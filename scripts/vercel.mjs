import {mkdir,cp,writeFile} from 'node:fs/promises';
import {documentPage} from '../server/site.js';
import {routes} from '../public/view.js';
await mkdir('site-output',{recursive:true});
await cp('public','site-output',{recursive:true,filter:src=>!src.endsWith('local-preview.js')});
for(const route of Object.keys(routes)){
 const name=route==='/'?'index':route.slice(1);
 await writeFile('site-output/'+name+'.html',documentPage(route));
}
