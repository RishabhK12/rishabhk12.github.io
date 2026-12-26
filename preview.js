// Produce an offline copy for reviewing local changes without a server.
// Use relative document links and inline the ES module graph for file://.
import {readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync} from 'node:fs';
import {build} from './build.js';
const folders=build();

function inlineModule(name){
  const source=readFileSync('assets/'+name,'utf8')
    .replace(/(from |import\()'\.\/([a-z]+\.js)'/g,(_,prefix,child)=>
      prefix+"'data:text/javascript;base64,"+Buffer.from(inlineModule(child)).toString('base64')+"'");
  return source;
}
const script=inlineModule('site.js');
cpSync('dist/assets','preview/assets',{recursive:true});
// Chrome ignores download on file:// links. Embed only the offline download.
const pdf='Rishabh-Kapoor.pdf';
const resumeDownload=existsSync('dist/'+pdf)?'data:application/pdf;base64,'+readFileSync('dist/'+pdf,'base64'):'';
if(resumeDownload)cpSync('dist/'+pdf,'preview/'+pdf);
else rmSync('preview/'+pdf,{force:true});
for(const folder of folders){
  const prefix='../'.repeat(folder.split('/').length-1)||'./';
  const html=readFileSync('dist/'+folder+'index.html','utf8')
    .replace(`href="/${pdf}" download`,`href="${resumeDownload}" download="${pdf}"`)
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
