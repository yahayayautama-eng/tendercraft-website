import { readFile, writeFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
const config = JSON.parse(await readFile(new URL('./huawei-indexnow.json', import.meta.url), 'utf8'));
if(config.host !== 'tendercrafthq.com' || !/^[a-f0-9]{32}\.txt$/.test(config.keyFile)) throw Error('Unexpected host/key');
const key = (await readFile(new URL(`../public/${config.keyFile}`,import.meta.url),'utf8')).trim();
if(config.keyFile !== `${key}.txt`) throw Error('Key mismatch');
const base = `https://${config.host}`, urlList=config.paths.map(p=>base+p);
function request(url, payload) {
 const args=['--silent','--show-error','--location','--max-time','30','--write-out','\n%{http_code}'];
 if(payload) args.push('--request','POST','--header','Content-Type: application/json; charset=utf-8','--data-binary','@-');
 args.push(url);
 const output=execFileSync('curl.exe',args,{encoding:'utf8',input:payload?JSON.stringify(payload):undefined,maxBuffer:5*1024*1024});
 const cut=output.lastIndexOf('\n'); return {status:Number(output.slice(cut+1)),body:output.slice(0,cut)};
}
if(!process.argv.includes('--submit')) console.log(JSON.stringify({mode:'dry-run',urlList},null,2));
else {
 const i=process.argv.indexOf('--report'); if(i<0 || !process.argv[i+1]) throw Error('New --report path required');
 const report=resolve(process.argv[i+1]);
 try {await access(report);throw Error('Report exists; inspect it before retrying');} catch(e){if(e.code!=='ENOENT')throw e;}
 const keyLocation=base+'/'+config.keyFile, proof=request(keyLocation);
 if(proof.status!==200 || proof.body.trim()!==key) throw Error('Public ownership proof mismatch');
 for(const url of urlList){const r=request(url);if(r.status!==200 || !r.body.includes(`rel="canonical" href="${url}"`) || /name="robots"[^>]*content="[^"]*noindex/i.test(r.body)) throw Error('Page failed preflight: '+url);}
 let result;
 try {const r=request('https://api.indexnow.org/indexnow',{host:config.host,key,keyLocation,urlList});result={submittedAt:new Date().toISOString(),endpoint:'https://api.indexnow.org/indexnow',status:r.status,urls:urlList,response:r.body.slice(0,1000),interpretation:r.status===200?'URLs received; indexing is a separate decision':r.status===202?'URLs received; key validation pending':'Submission failed'};}
 catch(e){result={attemptedAt:new Date().toISOString(),status:'unverified_network_error',urls:urlList,interpretation:'POST outcome unverified. Do not automatically duplicate the submission.',error:String(e.message).slice(0,600)};}
 await writeFile(report,JSON.stringify(result,null,2)+'\n',{flag:'wx'}); console.log(JSON.stringify(result,null,2));
 if(![200,202].includes(result.status)) process.exitCode=1;
}
