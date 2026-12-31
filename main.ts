const fs=require('fs');
const b=fs.readFileSync(process.argv[2]);
if(b.length){const t=b[b.length-1]===10;const a=b.toString('latin1').split('\n');if(t)a.pop();process.stdout.write(Buffer.from(a.reverse().join('\n')+(t?'\n':''),'latin1'));}



