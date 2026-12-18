import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {landscape,character,branding,poses,animated} from './characters.mjs'
import {icons} from './icons.mjs'

const catalog = {}
const downloads = {}
for(const [id,name,en,mascot] of [['leafnote','森页','Leafnote','小苔'],['foldtime','刻页','Foldtime','折折']]){
 const dir=new URL('../'+id+'/',import.meta.url)
 const read=path=>readFileSync(new URL(path,dir),'utf8')
 const write=(path,value)=>{
   const file=new URL(path,dir)
   mkdirSync(new URL('.',file),{recursive:true})
   const content=value.trim()+'\n'
   writeFileSync(file,content)
   if(path!=='landscape.svg')downloads[id+'/'+path]=content
 }
 const make=(path,w,h,contents)=>write(path+'.svg',
   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">\n${contents}\n</svg>`)
 for (const file of ['mark.svg','tokens.json'])downloads[id+'/'+file]=read(file)
 const colors=JSON.parse(read('tokens.json'))
 const css=Object.entries(colors).map(([mode,tokens])=>{
   const key=mode==='day'?'body':'body.dark'
   return key+' {\n'+Object.entries(tokens).map(([key,val])=>'  --'+key+': '+val+';').join('\n')+'\n}'
 }).join('\n')
 write('tokens.css','/* Generated from tokens.json by examples/src/build.mjs */\n'+css)
 if(id==='leafnote')write('landscape.svg',landscape)
 for(const pose of [...poses,'front','side','back']){
   make('ip/'+pose,288,288,character(id,pose))
 }
 make("ip/motion",288,288,animated(id))
 branding(id,name,en,read('mark.svg'),make)
 const items=icons(id,colors,make)
 write('icons/index.json',JSON.stringify(items,null,2))
 catalog[id]={name,en,mascot,poses,colors,icons:items}
}
// Classic script so the asset browser also works when opened from a local file.
writeFileSync(new URL('../catalog.js',import.meta.url),'const catalog='+JSON.stringify(catalog,null,2)+'\n')
// Local file origins may ignore an anchor's download attribute. Embed only the
// small editable assets for the offline catalog. The product demos use real files.
writeFileSync(new URL('../downloads.js',import.meta.url),'const downloads='+JSON.stringify(downloads,null,1)+'\n')
