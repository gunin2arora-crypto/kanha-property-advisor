// Real SDK conversation runner, with a scripted provider session instead of live AI.
// No provider credentials or network access are required for this test.
import test from 'node:test';
import assert from 'node:assert/strict';
import {runConversation, finalAnswer} from '@tensorpass/aiconnect';
import {propertyTools,SYSTEM} from '../src/catalog.js';
test('real AI Connect loop invokes property search and returns result to provider',async()=>{
  let steps=0;
  const session={providerId:'test',model:'scripted-test',async chat(req){
    steps++;
    if(steps===1){
      assert.ok(req.tools.some(t=>t.name==='search_properties'));
      return {message:{role:'assistant',content:'',toolCalls:[{id:'call_1',name:'search_properties',arguments:{maxPriceCr:3,minBhk:3}}]},finishReason:'toolCalls',model:'scripted-test'};
    }
    const result=JSON.parse(req.messages.find(m=>m.role==='tool').content);
    assert.deepEqual(result.matches.map(p=>p.id),['KP-101']);
    return {message:{role:'assistant',content:'Demo match: KP-101, ₹2.5 Cr, Ramesh Nagar.'},finishReason:'stop',model:'scripted-test'};
  }};
  const added=await runConversation({session,tools:propertyTools,messages:[{role:'system',content:SYSTEM},{role:'user',content:'3 BHK under 3 crore'}]});
  assert.equal(steps,2);
  assert.equal(finalAnswer(added).content,'Demo match: KP-101, ₹2.5 Cr, Ramesh Nagar.');
});
