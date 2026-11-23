import assert from 'node:assert/strict';
import {mkdir, rename, writeFile} from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import {createBuilder} from '../scripts/builder.mjs';
import {installedTemplate} from './helpers/installed-template.mjs';
const quiet={log(){},error(){}};
const request=id=>({requestId:id,kind:'PUBLISH_SITE',target:{merchantId:'29742a52-d824-469b-a395-52084345b7ad'}});
const deferred=()=>{let resolve;return{promise:new Promise(r=>resolve=r),resolve:v=>resolve(v)}};
test('HTTP accepts once, exposes volatile status and runs a single FIFO executor',async(t)=>{
 const entered=deferred(),release=deferred(),order=[];let active=0;
 const builder=createBuilder({logger:quiet,execute:async(r,{onProgress})=>{onProgress('building');assert.equal(active++,0);order.push(r.requestId);if(r.requestId==='one'){entered.resolve();await release.promise;}active--;return{status:'SUCCEEDED'}}});
 await new Promise(r=>builder.server.listen(0,'127.0.0.1',r));t.after(async()=>{release.resolve();await builder.stop();await new Promise(r=>builder.server.close(r));});
 const base=`http://127.0.0.1:${builder.server.address().port}`;
 const post=body=>fetch(base+'/build',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 assert.equal((await post(request('one'))).status,202);await entered.promise;
 assert.deepEqual(await(await fetch(base+'/healthz')).json(),{status:'ok',queued:0,running:1,current:{requestId:'one',kind:'PUBLISH_SITE',stage:'building'}});
 assert.equal((await post(request('two'))).status,202);assert.equal((await post(request('one'))).status,202);
 assert.equal((await post({...request('one'),target:{merchantId:'a1111111-1111-4111-8111-111111111111'}})).status,409);
 assert.equal((await post({})).status,400);assert.equal((await fetch(base+'/builds/missing')).status,404);
 assert.equal((await(await fetch(base+'/healthz')).json()).queued,1);
 assert.deepEqual(order,['one']);release.resolve();await builder.done;assert.deepEqual(order,['one','two']);
 assert.equal((await(await fetch(base+'/builds/two')).json()).status,'SUCCEEDED');
 assert.deepEqual(await(await fetch(base+'/healthz')).json(),{status:'ok',queued:0,running:0,current:null});
 const fresh=createBuilder({logger:quiet,execute:async()=>{assert.fail('No replay')}});assert.throws(()=>fresh.get('one'),{status:404});await fresh.stop();
});
test('stop drains the executing operation but discards waiting work',async()=>{
 const entered=deferred(),release=deferred();const order=[];
 const builder=createBuilder({logger:quiet,execute:async(r,{signal})=>{order.push(r.requestId);entered.resolve();await release.promise;assert.equal(signal.aborted,true);return{status:'SUCCEEDED'}}});
 builder.submit(request('one'));builder.submit(request('two'));await entered.promise;
 let ended=false;const stop=builder.stop().then(()=>{ended=true});await Promise.resolve();assert.equal(ended,false);release.resolve();await stop;
 assert.deepEqual(order,['one']);assert.throws(()=>builder.submit(request('three')),{status:503});
});
test('uncertain runtime fails its request without closing later manual operations',async()=>{
 const builder=createBuilder({logger:quiet,execute:async r=>{if(r.requestId==='one')throw new Error('build failure');throw Object.assign(new Error('runtime unknown'),{awaitingConfirmation:true})}});
 builder.submit(request('one'));builder.submit(request('two'));builder.submit(request('three'));await builder.done;
 assert.equal(builder.get('one').status,'FAILED');assert.equal(builder.get('two').status,'FAILED');assert.equal(builder.get('three').status,'FAILED');builder.submit(request('four'));await builder.done;assert.equal(builder.get('four').status,'FAILED');await builder.stop();
});


test('a submission at the drain completion boundary is executed without a later request', async () => {
 const order=[],secondEntered=deferred(),releaseSecond=deferred();let builder;
 builder=createBuilder({logger:quiet,execute:async request=>{
  order.push(request.requestId);
  if(request.requestId==='one')queueMicrotask(()=>queueMicrotask(()=>builder.submit({requestId:'two',kind:'PUBLISH_SITE',target:{merchantId:'29742a52-d824-469b-a395-52084345b7ad'}})));
  else {secondEntered.resolve();await releaseSecond.promise;}
  return {status:'SUCCEEDED'};
 }});
 builder.submit({requestId:'one',kind:'PUBLISH_SITE',target:{merchantId:'29742a52-d824-469b-a395-52084345b7ad'}});
 let completed=false;const done=builder.done.then(()=>{completed=true;});
 try {
  await secondEntered.promise;
  assert.equal(completed,false);
  assert.deepEqual(order,['one','two']);
  releaseSecond.resolve();await done;
  assert.equal(builder.get('two').status,'SUCCEEDED');
 } finally {releaseSecond.resolve();await builder.stop();}
});


test('deleted task kinds and click-bound publish targets are rejected while apply retains its template',async()=>{
 const builder=createBuilder({logger:quiet,execute:async()=>({status:'SUCCEEDED'})});
 for(const kind of ['INITIALIZE_SITE','SWITCH_TEMPLATE','ROLLBACK_RUNTIME','ROLLBACK_SITE_ARTIFACT'])
  assert.throws(()=>builder.submit({...request(kind),kind}),{status:400});
 for(const patch of [{templateId:'a'},{expectedContentRevision:'clicked'},{merchantId:'alias'}])
  assert.throws(()=>builder.submit({...request('invalid'),target:{...request('invalid').target,...patch}}),{status:400});
 builder.submit({requestId:'apply',kind:'APPLY_TEMPLATE',target:{templateId:'a',sourceCommit:'a'.repeat(40)}});
 await builder.done;assert.equal(builder.get('apply').status,'SUCCEEDED');await builder.stop();
});

test('installed site input uses the selected runtime independently of the build queue', async t => {
  const {root, sourceRoot, templateSources, config, document} = await installedTemplate(t);
  const identity = {runtimeId: 'runtime-validator-test', templateId: config.templateId, merchantId: config.id, siteUrl: config.siteUrl};
  const release = path.join(root, 'releases', identity.runtimeId);
  await mkdir(path.join(release, 'app'), {recursive: true});
  await rename(sourceRoot, path.join(release, 'source'));
  await writeFile(path.join(release, 'app/runtime.json'), JSON.stringify({runtimeId: identity.runtimeId, templateSources}));

  const entered = deferred(), releaseJob = deferred();
  const builder = createBuilder({localDataDir: root, logger: quiet, execute: async () => {
    entered.resolve();
    await releaseJob.promise;
    return {status: 'SUCCEEDED'};
  }});
  await new Promise(resolve => builder.server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    releaseJob.resolve();
    await builder.stop();
    await new Promise(resolve => builder.server.close(resolve));
  });
  const base = `http://127.0.0.1:${builder.server.address().port}`;
  const post = (route, body) => fetch(base + route, {
    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body),
    signal: AbortSignal.timeout(3000),
  });
  const siteInput = async (operation, body) => {
    const response = await post(`/internal/site-input/${operation}`, body);
    return {status: response.status, value: await response.json()};
  };

  builder.submit(request('waiting'));
  await entered.promise;
  const expected = {runtimeId: identity.runtimeId, templateId: config.templateId, document};
  assert.deepEqual(await siteInput('instantiate', identity), {status: 200, value: expected});
  const {siteId, ...missingSiteId} = document;
  assert.equal(siteId, identity.merchantId);
  assert.deepEqual(await siteInput('validate', {...identity, document: missingSiteId}), {status: 200, value: expected});
  const health = await (await fetch(base + '/healthz')).json();
  assert.equal(health.running, 1);
  assert.equal(health.queued, 0);
  assert.equal(health.current.requestId, 'waiting');

  const {layout, ...missingLayout} = document;
  assert.ok(layout);
  const invalid = await siteInput('validate', {...identity, document: missingLayout});
  assert.equal(invalid.status, 422);
  assert.equal(invalid.value.error.code, 'SITE_INPUT_INVALID');
  assert.ok(invalid.value.error.diagnostics.some(({pointer}) => pointer === '/layout'));
  const mismatched = await siteInput('validate', {...identity, document: {...document, siteId: null}});
  assert.equal(mismatched.status, 422);
  assert.equal((await siteInput('validate', {...identity, document: []})).status, 400);
  assert.equal((await siteInput('instantiate', {...identity, runtimeId: '../invalid'})).status, 400);
  for (const patch of [{runtimeId: 'missing'}, {templateId: 'uninstalled'}]) {
    const unavailable = await siteInput('instantiate', {...identity, ...patch});
    assert.equal(unavailable.status, 503);
    assert.equal(unavailable.value.error.code, 'SITE_VALIDATOR_UNAVAILABLE');
  }

  const defaultsPath = path.join(release, 'source/src/templates/template-a/site-schema/current.json');
  await writeFile(defaultsPath, JSON.stringify(missingLayout));
  const badDefaults = await siteInput('instantiate', identity);
  assert.equal(badDefaults.status, 500);
  assert.equal(badDefaults.value.error.code, 'TEMPLATE_DEFAULT_INVALID');
  assert.equal((await post('/build', {padding: 'x'.repeat(64 * 1024)})).status, 413);
});
