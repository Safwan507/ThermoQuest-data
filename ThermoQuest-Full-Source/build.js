import {createHash} from 'node:crypto';
import {readFile,writeFile,access,mkdir,copyFile} from 'node:fs/promises';
import {build} from 'esbuild';
const base=new URL('./dist/',import.meta.url);await copyFile(new URL('./src/equipment-art.js',import.meta.url),new URL('equipment-art.js',base));
for(const name of ['index.html','style.css','app.js','core.js','adventure.js','equipment-art.js'])await access(new URL(name,base));
await build({entryPoints:['src/three/scene.js'],bundle:true,format:'esm',platform:'browser',target:'es2020',outfile:'dist/scene.bundle.js',minify:true,legalComments:'eof'});
const result=await build({entryPoints:['dist/app.js'],bundle:true,format:'iife',platform:'browser',target:'es2020',write:false,minify:true,legalComments:'eof'});
const js=result.outputFiles[0].text;await writeFile(new URL('app.bundle.js',base),js);
let html=await readFile(new URL('index.html',base),'utf8'),css=await readFile(new URL('style.css',base),'utf8'),offlineJS=js;
const hash=text=>createHash('sha256').update(text).digest('hex').slice(0,12);
const scriptTag=`<script defer src="./app.bundle.js?v=${hash(js)}"></script>`,styleTag=`<link rel="stylesheet" href="./style.css?v=${hash(css)}">`;
html=html.replace(/<script[^>]*src="\.\/app(?:\.bundle)?\.js(?:\?[^"]*)?"><\/script>/,scriptTag).replace(/<link rel="stylesheet" href="\.\/style\.css(?:\?[^"]*)?">/,styleTag);await writeFile(new URL('index.html',base),html);
for(let [file,type]of [['world.png','image/png'],['thermo.png','image/png'],['industrial-hero.jpg','image/jpeg']]){const data='data:'+type+';base64,'+(await readFile(new URL('assets/'+file,base))).toString('base64');css=css.replaceAll('./assets/'+file,data);offlineJS=offlineJS.replaceAll('./assets/'+file,data);}
let offline=html.replace(styleTag,()=>'<style>'+css+'</style>').replace(scriptTag,()=>'<script>\n'+offlineJS.replaceAll('</script','<\\/script')+'\n</script>');
await writeFile(new URL('./ThermoQuest-Offline.html',import.meta.url),offline);
console.log('Built true-3D scene, application bundle and self-contained offline edition.');
