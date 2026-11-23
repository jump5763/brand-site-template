import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { isMerchantId } from "../src/server/site-input.mjs";

const safeId = value => typeof value === "string" && /^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(value);
const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
const failure = (status, code, message, details) => Object.assign(new Error(message), { status, code }, details);
const unavailable = cause => failure(503, "SITE_VALIDATOR_UNAVAILABLE", "The installed site validator is unavailable", { cause });

async function loadInstalledInput(localDataDir, runtimeId, templateId) {
  const release = path.join(localDataDir, "releases", runtimeId);
  const sourceRoot = path.join(release, "source");
  try {
    const runtime = JSON.parse(await readFile(path.join(release, "app/runtime.json"), "utf8"));
    if (runtime.runtimeId !== runtimeId || !Object.hasOwn(runtime.templateSources ?? {}, templateId)) {
      throw new Error("Runtime identity or installed template does not match");
    }
    const input = await import(pathToFileURL(path.join(sourceRoot, "src/server/site-input.mjs")).href);
    for (const name of ["validateSiteInput", "normalizeMerchantDocument", "instantiateSiteDefaults"]) {
      if (typeof input[name] !== "function") throw new Error(`Missing ${name} export`);
    }
    return { sourceRoot, input };
  } catch (cause) {
    throw unavailable(cause);
  }
}

export async function runInstalledSiteInput(localDataDir, operation, request) {
  const { runtimeId, templateId, merchantId, siteUrl, document } = request ?? {};
  const url = typeof siteUrl === "string" ? URL.parse(siteUrl) : null;
  if (!safeId(runtimeId) || !safeId(templateId) || !isMerchantId(merchantId) ||
      !url || !["http:", "https:"].includes(url.protocol) || url.origin !== siteUrl ||
      (operation === "validate" && !isObject(document))) {
    throw failure(400, "INVALID_SITE_INPUT_REQUEST", "Expected runtimeId, templateId, merchantId, an HTTP(S) site origin and a document for validation");
  }

  const { sourceRoot, input } = await loadInstalledInput(localDataDir, runtimeId, templateId);
  const identity = { siteId: merchantId, templateId, siteUrl };
  const validate = value => input.validateSiteInput({ sourceRoot, templateId, document: value, identity });
  if (operation === "validate") {
    const normalized = input.normalizeMerchantDocument({ merchantId, document });
    return { runtimeId, templateId, document: await validate(normalized) };
  }

  const defaultsPath = path.join(sourceRoot, "src/templates", templateId, "site-schema/current.json");
  const defaults = await readFile(defaultsPath, "utf8").catch(cause => { throw unavailable(cause); });
  try {
    const initialized = input.instantiateSiteDefaults(JSON.parse(defaults), identity);
    return { runtimeId, templateId, document: await validate(initialized) };
  } catch (cause) {
    if (cause.status === 503) throw cause;
    throw failure(500, "TEMPLATE_DEFAULT_INVALID", "The installed template defaults are invalid", {
      cause, diagnostics: cause.diagnostics,
    });
  }
}
