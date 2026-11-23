import http from "node:http";
import { isMerchantId } from "../src/server/site-input.mjs";
import { isDeepStrictEqual } from "node:util";
import { runInstalledSiteInput } from "./installed-site-input.mjs";

export const operationKinds = ["APPLY_TEMPLATE", "PUBLISH_SITE"];
const safeId = /^[a-zA-Z0-9][a-zA-Z0-9_-]*$/;
const fail = (status, message, code) => Object.assign(new Error(message), { status, code });

async function readJson(request, maxBytes = Infinity) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBytes) throw fail(413, "Request too large");
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw fail(400, "Invalid JSON", "INVALID_JSON");
  }
}

/** One HTTP process owns the queue and its volatile observations. Nothing replays on restart. */
export function createBuilder({ execute, localDataDir, logger = console }) {
  const records = new Map(), queue = [];
  let accepting = true, processing, current = null;
  const cancellation = new AbortController();
  async function drain() {
    while (queue.length) {
      const record = queue.shift();
      record.status = "RUNNING";
      record.stage = "starting";
      current = record;
      try {
        const result = await execute(record.request, { signal: cancellation.signal,
          onProgress: stage => { record.stage = stage; } });
        Object.assign(record, result);
      } catch (error) {
        Object.assign(record, { status: "FAILED", error: { code: error.code || "BUILD_FAILED", message: error.message } });
        logger.error(`Builder ${record.requestId}: ${error.message}`);
      }
      current = null;
      record.finishedAt = new Date().toISOString();
    }
  }
  function startDrain() {
    processing = Promise.resolve().then(drain).finally(() => {
      processing = undefined;
      // A submission may arrive after drain exits but before this continuation.
      // Chain the next pass so callers already awaiting done include that work.
      if (queue.length && accepting) return startDrain();
    });
    return processing;
  }
  function submit(request) {
    if (!request || !safeId.test(request.requestId || "") || !operationKinds.includes(request.kind) ||
      !request.target || typeof request.target !== "object" || Array.isArray(request.target)) throw fail(400, "Expected requestId, kind and target");
    if (request.kind === "PUBLISH_SITE" && (!isMerchantId(request.target.merchantId) ||
      Object.keys(request.target).join(",") !== "merchantId")) throw fail(400, "PUBLISH_SITE target must contain only merchantId");
    if (request.kind === "APPLY_TEMPLATE" && !safeId.test(request.target.templateId || "")) throw fail(400, "templateId is required");
    const existing = records.get(request.requestId);
    if (existing) {
      if (!isDeepStrictEqual(existing.request, request)) throw fail(409, "requestId belongs to another operation");
      return existing;
    }
    if (!accepting) throw fail(503, "Builder is stopping");
    const record = { requestId: request.requestId, request: structuredClone(request), status: "QUEUED", stage: "queued", createdAt: new Date().toISOString() };
    records.set(request.requestId, record);queue.push(record);
    if (!processing) startDrain();
    return record;
  }
  function get(id) { const value = records.get(id); if (!value) throw fail(404, "No request record in this Builder process");return value; }
  const json = (res, status, value) => { res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });res.end(JSON.stringify(value)); };
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");
      if (req.method === "GET" && url.pathname === "/healthz") return json(res, accepting ? 200 : 503, { status: accepting ? "ok" : "unavailable", queued: queue.length, running: current ? 1 : 0,
        current: current ? { requestId: current.requestId, kind: current.request.kind, stage: current.stage } : null });
      if (req.method === "GET" && url.pathname.startsWith("/builds/")) return json(res, 200, get(decodeURIComponent(url.pathname.slice(8))));
      if (req.method === "POST" && url.pathname === "/build") {
        const record = submit(await readJson(req, 64 * 1024));
        return json(res, 202, { requestId: record.requestId, status: record.status });
      }
      const operation = /^\/internal\/site-input\/(validate|instantiate)$/.exec(url.pathname)?.[1];
      if (req.method === "POST" && operation) {
        return json(res, 200, await runInstalledSiteInput(localDataDir, operation, await readJson(req)));
      }
      throw fail(404,"Not found");
    } catch (error) {
      json(res, error.status || 500, {
        error: { code: error.code, message: error.message, diagnostics: error.diagnostics },
      });
    }
  });
  return { server, submit, get, get done(){return processing||Promise.resolve();}, async stop(){
    accepting=false;queue.length=0;cancellation.abort();await processing;
  } };
}
