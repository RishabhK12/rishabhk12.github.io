import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';

const pdf='public/Rishabh-Kapoor.pdf';
const hash=createHash('sha256').update(readFileSync(pdf)).digest('hex');
const svg=execFileSync('pdftocairo',['-svg',pdf,'-'],{encoding:'utf8',maxBuffer:8*1024*1024});
// The SVG contains glyphs only. Use Poppler's linked text bounds for a matching HTML layer.
const xml=execFileSync('pdftohtml',['-xml','-stdout','-i','-nomerge','-zoom','3',pdf],{encoding:'utf8'});
const pages=xml.match(/<page [^>]+>/g);
if(pages?.length!==1)throw new Error('The resume preview requires a single-page PDF.');
const number=(tag,key)=>Number(tag.match(new RegExp(key+'="([\\d.]+)"'))?.[1]);
const width=number(pages[0],'width'), height=number(pages[0],'height');
const links=[];
for(const [tag,href,content] of xml.matchAll(/<text [^>]*>\s*<a href="((?:https?:\/\/|mailto:)[^"]+)">(.*?)<\/a>/g)){
  const label=content.replace(/<[^>]*>/g,'').trim();
  const bounds=['left','top','width','height'].map((key,i)=>
    +(100*number(tag,key)/(i%2?height:width)).toFixed(4));
  if(!bounds.every(Number.isFinite))throw new Error('Invalid resume link bounds for '+href);
  links.push({href,label,bounds});
}
if(!links.length)throw new Error('No linked text found in resume.');
writeFileSync('resume-links.json',JSON.stringify({hash,links},null,2)+'\n');
writeFileSync('assets/resume.svg',svg.trimEnd()+'\n<!-- PDF SHA-256: '+hash+' -->\n');
