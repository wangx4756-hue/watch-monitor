// Guard the number of synchronous GM reads per order calculation, independent of provider count.
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync('watch-monitor.user.js','utf8');
const code=src.slice(src.indexOf('  const GXT230_SOURCE_PREFS='),src.indexOf('  const GXT230_MANUAL='));
const store=new Map(), reads=new Map();
const get=(k,d)=>{reads.set(k,(reads.get(k)||0)+1);return structuredClone(store.get(k)??d)};
const api=Function('GM_getValue','GM_setValue',code+'\nreturn {order:gxt228Order,toggle:gxt2064SetEnabled,mark:gxt2064MarkSource,move:gxt2064MoveSource}')(get,(k,v)=>store.set(k,structuredClone(v)));
function order(){
  reads.clear();
  const result=api.order({source:'avsox'},'magnet');
  assert.equal(reads.get('gxt2064-magnet-sources'),1);
  assert.equal(reads.get('gxt230-supplement-sources'),1);
  return result;
}
assert.deepEqual(order(),['sukebei','bt4g','knaben','bitsearch','btdig']);
store.set('gxt230-supplement-sources',{knaben:false});
assert(!order().includes('knaben'));
api.toggle('knaben',true);
api.move('knaben',-1);
assert.equal(order()[0],'knaben');
api.mark('knaben',{until:Date.now()+30000});
assert(!order().includes('knaben'));
api.mark('knaben',{until:0});
assert.equal(order()[0],'knaben');
api.toggle('knaben',false);
assert(!order().includes('knaben'));
console.log('PASS bounded GM reads and live settings, legacy fallback, order and cooldown');
