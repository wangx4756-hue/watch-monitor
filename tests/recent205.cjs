const s=require('fs').readFileSync('watch-monitor.user.js','utf8'),assert=require('node:assert/strict');
const {run,pub}=Function(s.slice(s.indexOf('  function calendarDay('),s.indexOf('  function scanFreshGuard('))+s.slice(s.indexOf('  function publicationTime('),s.indexOf('  function gxt201RecentPrefs'))+'return {run:gxt201RecentRows,pub:publicationTime}')();
const now=Date.parse('2026-06-01T13:00+08:00');
const items=['2026-05-30','2026-05-29','2026-06-01 12:30','2026-06-01 14:00','', '2026-02-30','2026-06-01 08:00'].map((date,i)=>({date,i,region:i?'jp':'en',seen:true,addedAt:now,gxt201NewAt:now}));
// Preserve the independent calendar parser tests. Scan events determine recent updates.
assert.deepEqual(items.filter(x=>pub(x)<=now&&pub(x)>=Date.parse('2026-05-30T00:00+08:00')).sort((a,b)=>pub(b)-pub(a)).map(x=>x.i),[2,6,0]);
items[0].gxt201NewAt=now-2*86400000;
items[1].monitorReview={};
items[2].monitorBaseline=true;
items[3].gxt201NewAt=now+100;
items[4].gxt201NewAt=now-10;
items[5].variantCoveredBy='other';
items[6].historyOnly72=true;
items.push({region:'jp',i:7,date:'2026-06-01',addedAt:now},
  {region:'jp',i:8,date:'2024-11-30',variantUpgradeFrom:'old',gxt201NewAt:now});
assert.deepEqual(run({items},3,'all',now).map(x=>x.i),[8,4,0]);
assert.equal(run({items},1,'en',now).length,0);
assert.equal(run({items},7,'jp',now).length,2);
