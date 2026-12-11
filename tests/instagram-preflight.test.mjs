import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {preflight} from '../skills/instagram-agent/scripts/preflight.mjs';
const {now,tests}=JSON.parse(readFileSync(new URL('./instagram-preflight-fixtures.json',import.meta.url),'utf8'));
for(const t of tests)test(t.name,()=>{const v=preflight(t.request,now);assert.equal(v.status,t.expected);assert.equal(v.executes,false);});
