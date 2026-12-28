// Lands with a controller tuned for one camera delay while the real delay is different. 8 m/s wind, 1,000 landings each.
const {Landing}=require('./sim.js');const G=require('./results.json').best,out=[];
for(const t of[.1,.2]){const g=G[t],pts=[];for(let ms=60;ms<=300;ms+=20){let k=0;for(let i=0;i<1000;i++)k+=Landing.land({wind:8,delay:ms/1000,kp:g.kp,kd:g.kd,ki:g.ki,seed:70000+i}).err<=.1;pts.push([ms,+(k/10).toFixed(1)])}out.push({tuned_ms:t*1000,pts})}
require('fs').writeFileSync('mismatch.json',JSON.stringify(out));console.log(JSON.stringify(out));
