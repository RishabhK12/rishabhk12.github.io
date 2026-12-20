// Produce an offline copy for reviewing local changes without a server.
// Use relative document links and inline the ES module graph for file://.
import {readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync} from 'node:fs';
import {build} from './build.js';
import {projects} from './content.js';
build();

function inlineModule(name){
  const source=readFileSync('assets/'+name,'utf8')
    .replace(/(from |import\()'\.\/([a-z]+\.js)'/g,(_,prefix,child)=>
      prefix+"'data:text/javascript;base64,"+Buffer.from(inlineModule(child)).toString('base64')+"'");
  return source;
}
const script=inlineModule('site.js');
cpSync('dist/assets','preview/assets',{recursive:true});
for(const asset of ['portrait.webp','Rishabh-Kapoor.pdf']){
  if(existsSync('dist/'+asset))cpSync('dist/'+asset,'preview/'+asset);
  else rmSync('preview/'+asset,{force:true});
}
for(const folder of ['',...projects.map(p=>'projects/'+p.id+'/')]){
  const prefix=folder?'../../':'./';
  const html=readFileSync('dist/'+folder+'index.html','utf8')
    .replace(/(href|src)="\/([^"]*)"/g,(_,attr,path)=>{
      const [resource,hash]=path.split('#');
      const url=resource===''||resource.endsWith('/')?resource+'index.html':resource;
      return attr+'="'+prefix+url+(hash?'#'+hash:'')+'"';
    })
    .replace(/<script type="module" src="[^"]+"><\/script>/,()=>'<script type="module">'+script+'</script>');
  mkdirSync('preview/'+folder,{recursive:true});
  writeFileSync('preview/'+folder+'index.html',html);
}
console.log('Offline site ready in preview/index.html');
