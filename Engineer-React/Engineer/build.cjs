const fs=require('fs');
const out=require('esbuild').buildSync({entryPoints:['App.jsx'],bundle:true,write:false,minify:true,loader:{'.wav':'dataurl','.png':'dataurl'},define:{'process.env.NODE_ENV':'"production"'}});
const css=fs.readFileSync('style.css','utf8').replace('font.woff2','data:font/woff2;base64,'+fs.readFileSync('font.woff2','base64'));
const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Anant Jain — Creator</title><style>'+css+'</style><div id="root"></div><script>'+out.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')+'</script></html>';
fs.writeFileSync('index.html',html);
if(process.argv.includes('--serve'))require('http').createServer((req,res)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html)}).listen(3000,'127.0.0.1',()=>console.log('http://localhost:3000'));
