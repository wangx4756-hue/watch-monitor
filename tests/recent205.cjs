const s=require('fs').readFileSync('watch-monitor.user.js','utf8'),assert=require('node:assert/strict');
const run=Function(s.slice(s.indexOf('  function calendarDay('),s.indexOf('  function scanFreshGuard('))+s.slice(s.indexOf('  function publicationTime('),s.indexOf('  function gxt201RecentPrefs'))+'return gxt201RecentRows')();
const now=Date.parse('2026-06-01T13:00+08:00');
const items=['2026-05-30','2026-05-29','2026-06-01 12:30','2026-06-01 14:00','', '2026-02-30','2026-06-01 08:00'].map((date,i)=>({date,i,region:i?'jp':'en',seen:true,addedAt:now,gxt201NewAt:now}));
assert.deepEqual(run({items},3,'all',now).map(x=>x.i),[2,6,0]);
assert.equal(run({items},1,'en',now).length,0);
assert.equal(run({items},7,'jp',now).length,3);
