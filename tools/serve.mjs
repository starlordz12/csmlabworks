import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const files = new Map([['/',['index.html','text/html; charset=utf-8']],['/style.css',['style.css','text/css']],['/app.mjs',['app.mjs','text/javascript']],['/cipher.mjs',['cipher.mjs','text/javascript']]]);
const server = createServer(async(req,res)=>{
  const url = new URL(req.url,'http://127.0.0.1');
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'}).end();return;}
  const file = files.get(url.pathname);
  if(!file){res.writeHead(404).end('Not found');return;}
  try{const bytes=await readFile(new URL('../demo/'+file[0],import.meta.url));res.writeHead(200,{'Content-Type':file[1],'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; style-src 'self'; script-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"});res.end(req.method==='HEAD'?undefined:bytes);}catch{res.writeHead(500).end('Unable to read demo file');}
});
server.on('error',error=>{console.error(error.message);process.exitCode=1;});
server.listen(8080,'127.0.0.1',()=>console.log('Cipher Fieldnotes: http://127.0.0.1:8080 (Ctrl+C to stop)'));
