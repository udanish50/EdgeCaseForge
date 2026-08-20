const E=require('../engine.js'); const data=require('../datasets.node.js');
let pass=0,fail=0,skipped=0; const rows=[];
for(const x of data.samples){ if(x.skipExact){skipped++;continue;} const a=E.analyzeCode(x.code); const ok=a.time===x.expected && (!x.spaceExpected||a.space===x.spaceExpected); rows.push({id:x.id,expected:x.expected,got:a.time,space:a.space,ok}); if(ok)pass++; else fail++; }
console.table(rows); console.log(JSON.stringify({pass,fail,skipped,total:pass+fail},null,2)); if(fail)process.exit(1);