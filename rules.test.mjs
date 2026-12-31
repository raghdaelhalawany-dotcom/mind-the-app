import {rate} from "../src/engine.js";import {CRITERIA,TOPICS,sourceText} from "../src/criteria.js";import {APPS} from "../src/apps.js";import {TEXT} from "../src/text.js";import assert from "assert";
const all=v=>Object.fromEntries(CRITERIA.map(c=>[c.id,v]));
assert.equal(CRITERIA.length,15);assert.equal(rate({}).status,"unknown");assert.equal(rate(all("yes")).status,"ok");assert.equal(rate(all("no")).status,"serious");
for(const c of CRITERIA){assert(TOPICS.some(t=>t.id===c.topic));for(const l of["en","nl"])assert(c.q[l]&&c.act[l]);
 assert.equal(rate({...all("yes"),[c.id]:"no"}).status,c.level);assert.equal(rate({...all("yes"),[c.id]:"unknown"}).status,"unknown");}
const ids=CRITERIA.map(c=>c.id);for(const a of APPS)for(const x of[...a.no,...a.unknown])assert(ids.includes(x),x);
const ks=o=>Object.keys(o).flatMap(k=>typeof o[k]==="object"?Object.keys(o[k]).map(j=>k+j):k).join();assert.equal(ks(TEXT.en),ks(TEXT.nl));
assert.deepEqual(rate(APPS[0].answers),rate(APPS[0].answers));
for(const c of CRITERIA)assert(!/Good|GDPR|Act| and /.test(sourceText(c.source,"nl")),c.source);console.log("ok",APPS.map(a=>[a.name,rate(a.answers).status,rate(a.answers).actions.map(x=>x.id).join("|")]));
