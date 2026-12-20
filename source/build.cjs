const fs=require('fs')
process.chdir(__dirname)
const js=require('esbuild').buildSync({entryPoints:['app.jsx'],bundle:true,minify:true,write:false,loader:{'.png':'dataurl'},define:{'process.env.NODE_ENV':'"production"'}}).outputFiles[0].text
const css=fs.readFileSync('style.css','utf8').replace('font.woff2','data:font/woff2;base64,'+fs.readFileSync('font.woff2','base64'))
fs.writeFileSync('../index.html',`<!doctype html><html lang="en"><meta charset=utf-8><meta name="viewport" content="width=device-width, initial-scale=1"><title>Anant Jain — Software Engineer</title><style>${css}</style><div id="root"></div><script>${js}</script></html>`)
