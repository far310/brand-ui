// Original SVG characters. Run from any directory with node examples/src/build.mjs.
import {readFileSync} from 'node:fs'
const forest = readFileSync(new URL('../leafnote/forest.svg',import.meta.url),'utf8')
const scout = forest.match(/ <g class="scout">([\s\S]*?)\n <\/g>/)[1]
const flower = forest.match(/<g id="flower".*?<\/g>/)[0]
const [before,middle] = scout.split('<g class="eye"')
const hat = middle.slice(middle.indexOf('<path d="M104 146'))
export const landscape = forest.replace(/ <g class="scout">[\s\S]*?\n <\/g>/,'')
export const poses = ['idle','focus','joy','wonder','rest','retry']
const spark = (x,y,scale=1,color='#ffbf36') => `<path transform="translate(${x} ${y}) scale(${scale})" fill="${color}" d="M0-21Q3-3 17 0Q3 3 0 21Q-3 3-17 0Q-3-3 0-21"/>`
const strokes = (d,c,w=4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const eyes = (m,c) => {
 const lines={
   joy:'M-22 0q6-12 12 0 M10 0q6-12 12 0',
   rest:'M-22 0q6 7 12 0 M10 0q6 7 12 0',
   retry:'M-20 -6l8 6-8 6 M20-6l-8 6 8 6',
   focus:'M-24 -8l12 4 M24 -8l-12 4 M-16 1v4 M16 1v4'
 }
 return lines[m]?strokes(lines[m],c,4):`<g fill="${c}"><ellipse cx="-15" rx="5" ry="7"/><ellipse cx="15" rx="5" ry="7"/></g>`
}
function face(m,light=false){
 const c=light?'#fffde8':'#422f2a'
 const mouth=m==='joy'?'<path d="M-8 10Q0 28 8 10Z" fill="'+c+'"/>':m==='wonder'?'<ellipse cy="14" rx="4" ry="6" fill="'+c+'"/>':
   strokes(m==='retry'?'M-6 16q6-7 12 0':m==='focus'?'M-4 13h8':'M-6 12q6 8 12 0',c,3.3)
 return `<g class="eyes">${eyes(m,c)}</g>${mouth}<g fill="${light?'#fb9689':'#f89572'}"><ellipse cx="-26" cy="10" rx="7" ry="4"/><ellipse cx="23" cy="10" rx="6" ry="4"/></g>`
}
function detail(m,ink){
 if(m==='joy')return spark(70,99,1.3)+spark(215,55,.88,'#ff8f67')+spark(256,98,.55)+spark(40,145,.55,'#aba2f9')
 if(m==='rest')return strokes('M204 71h13l-13 13h13 M226 45h19l-19 19h19',ink,5)
 if(m==='retry')return strokes('M211 57q21-23 40-2l-1-13M251 55h-14 M251 68q-19 23-40 2v13 M211 70h14',ink,5)
 if(m==='wonder')return strokes('M202 41q2-15 18-12q18 6 0 21l-4 6M213 67v1',ink,6)
 if(m==='focus')return spark(66,92,.8)+spark(49,116,.48)
 return ''
}
const leaf = '<path d="M182 104q-49-67-97-16q41 35 97 16" fill="#51893b" stroke="#345227" stroke-width="4"/>'+strokes('M105 87q40-6 66 15','#b4e875')
function snail(m){
 let figure
 if(m==='front'||m==='back'){
   const rear=m==='back'
   const shell='<ellipse cx="144" cy="156" rx="81" ry="77" fill="#f88146" stroke="#693c2f" stroke-width="4"/>'+strokes('M149 149c-18-19-43 9-18 24c42 25 62-45 11-51c-72-6-60 100 8 84q52-10 55-63','#ffbf69',13)
   const feet='<path d="M101 182Q74 216 99 231Q144 250 189 231Q214 218 187 182" fill="#ffdc89" stroke="#693c2f" stroke-width="4"/>'
   const ears=strokes('M123 112q-2-22-26-47M165 112q2-22 26-47','#693c2f',6)+'<g fill="#693c2f"><circle cx="97" cy="65" r="8"/><circle cx="191" cy="65" r="8"/></g>'
   figure=ears+(rear?feet+shell:shell+feet+'<path d="M95 160C72 73 216 73 193 160Q180 190 192 212Q146 244 96 212Q108 183 95 160" fill="#ffdc89" stroke="#693c2f" stroke-width="4"/><g transform="translate(144 140) scale(1.2)">'+face('idle')+'</g>')+leaf+'<use href="#flower" transform="translate(145 88)"/>'
 }else{
   const a=m==='joy'?-8:m==='focus'?6:m==='rest'?9:0
   const look=m==='focus'?'<g transform="translate(289 214)">'+strokes('M14 18l18 19','#683929',10)+'<circle r="27" fill="#d1f8ff" fill-opacity=".5" stroke="#37475c" stroke-width="6"/>'+strokes('M-16-3q1-10 13-12','#fff')+'</g>':''
   figure=`<g transform="translate(-44 -46) rotate(${a} 183 253)">${before}<g transform="translate(255 193)">${m==='side'?'<ellipse cx="12" cy="0" rx="5" ry="7" fill="#422f2a"/><ellipse cx="2" cy="12" rx="7" ry="4" fill="#f89572"/>'+strokes('M17 12q5 5 10 0','#67362b',3):face(m)}</g>${hat}${look}</g>`
 }
 return '<defs>'+flower+'</defs>'+detail(m,'#f89042')+figure
}
function fold(m){
 const ink='#172522',line='#132320'
 const arms={
   idle:[[-28,22],[28,22]],focus:[[-30,0],[30,-9]],joy:[[-32,-41],[32,-41]],
   wonder:[[-19,-16],[19,-16]],rest:[[-8,20],[8,20]],retry:[[-30,20],[26,-34]]
 }
 const a=arms[m]||arms.idle
 const paint=(d,fill,w=4)=>`<path d="${d}" fill="${fill}" stroke="${line}" stroke-width="${w}" stroke-linejoin="round"/>`
 const rear=m==='back',side=m==='side'
 const legs=strokes('M112 208v29q-2 7-13 7h-9 M176 208v29q2 7 13 7h9',line,11)
 const hands=a.map(([x,y],i)=>{
   const cx=i?217:71,ex=cx+x,ey=144+y
   return '<g class="arm-'+i+'">'+strokes('M'+(i?175:113)+' 143Q'+(cx+x*.67).toFixed(2)+' '+(158+y*.7).toFixed(2)+' '+ex+' '+ey,line,7)+
    '<circle cx="'+ex+'" cy="'+ey+'" r="12" stroke="'+ink+'" stroke-width="4" fill="#faffea"/></g>'
 }).join('')
 const body=paint('M75 67H213L201 110L166 146L210 197L209 215H79L78 197L122 146L86 110Z',ink)+
   '<path d="M86 110L123 146L79 196L78 70ZM201 110L166 146L210 196L211 70Z" fill="#445348"/>'+
   paint('M69 60H219L211 87H77Z','#b9fa56')+
   '<path d="M68 60L104 60L80 84Z" fill="#89c93c"/>'+
   paint('M77 196H211L219 220H69Z','#b9fa56')+
   '<path d="M84 195L145 166L203 195Z" fill="#b9a8fb"/><path d="M84 195L145 166L131 195Z" fill="#8270d3"/><path d="M143 149h4v12h-4z" fill="#eee9ff"/>'
 const features=rear?strokes('M123 106h42l-21 19z','#9d8dda',5):'<g transform="translate(144 105)">'+face(m,true)+'</g>'
 const angle=m==='joy'?-9:m==='rest'?7:m==='focus'?4:0
 const sideView=paint('M110 66H178L167 144L178 214H110L121 144Z',ink)+paint('M103 58h82v25h-82zM103 196h82v25h-82z','#b9fa56')+
   '<path d="M113 84h62l-53 60zM122 145l53 49h-62z" fill="#48584a"/>'+strokes('M145 143Q173 165 192 156',ink,8)+'<circle cx="194" cy="156" r="12" fill="#fffce7" stroke="#142722" stroke-width="4"/>'+strokes('M144 221v22h19',line,11)
 return (side?sideView:legs+'<g transform="rotate('+angle+' 144 152)">'+hands+body+features+'</g>')+
  '<g transform="translate(32 -11) scale(.85)">'+detail(m,'#9384f8')+'</g>'
}
export function character(id,m){
 return (id==='leafnote'?snail:fold)(m)
}
export function branding(id,name,en,mark,make){
 const leaf=id==='leafnote'
 const text=leaf?'#173c30':'#151b17', bg=leaf?'#dcf3aa':'#d5cbff'
 const avatar='<circle cx="144" cy="144" r="142" fill="'+bg+'"/><g transform="translate(0 -5)">'+character(id,'idle')+'</g>'
 make('ip/avatar',288,288,avatar)
 const symbol=mark.slice(mark.indexOf('>')+1,mark.lastIndexOf('</svg>'))
 const label=(color)=>`<g fill="${color}" font-family="system-ui,sans-serif"><text x="63" y="42" font-weight="850" font-size="34">${name}</text><text x="144" y="41" font-size="25" font-weight="700">${en}</text></g>`
 const lockup=(color)=>'<g transform="translate(3 7)">'+symbol+'</g>'+label(color)
 make('brand/horizontal',288,62,lockup(text))
 make('brand/reverse',288,62,lockup('#f7ffe8'))
 const mono=leaf?'<path d="M2 11Q23 9 23 29V44Q2 39 2 11M25 44V23Q25 4 46 4Q46 32 25 44"/>':'<path d="M4 4H44L25 24L44 44H4L23 24ZM4 9L18 24L4 39Z"/>'
 make('brand/mono',48,48,'<g fill="'+text+'">'+mono+'</g>')
 make('brand/white',48,48,'<g fill="#fff">'+mono+'</g>')
 make('brand/avatar-end',367,90,'<g transform="translate(0 13)">'+lockup(text)+'</g><g transform="translate(278 2) scale(.3)">'+avatar+'</g>')
 make('brand/avatar-top',300,220,'<g transform="translate(80 0) scale(.49)">'+avatar+'</g><g transform="translate(8 150)">'+lockup(text)+'</g>')
}

export function animated(id){
 const leaf=id==='leafnote'
 const art=character(id,'idle').replace('<g fill="#613831"','<g class="feelers" fill="#613831"')
 const fx=leaf?spark(78,62,1,'#ffae30')+spark(220,46,.66):spark(223,48,.85,'#9379ed')+spark(55,70,.5)
 return `<style>
 @media(prefers-reduced-motion:no-preference){
  .eyes{transform-box:fill-box;transform-origin:center;animation:blink 3.6s infinite}
  .feelers{transform-origin:252px 169px;animation:feel 3.6s ease-in-out infinite}
  .arm-1{transform-origin:175px 143px;animation:wave 3.6s ease-in-out infinite}
  .arm-0{transform-origin:113px 143px;animation:left 3.6s ease-in-out infinite}
  .stars{animation:flash 3.6s ease-in-out infinite}
  .pose{transform-origin:144px 240px;animation:nod 3.6s ease-in-out infinite}
 }
 @keyframes blink{0%,13%,18%,79%,85%,100%{transform:scaleY(1)}15%,82%{transform:scaleY(.06)}}
 @keyframes feel{0%,100%{transform:rotate(0)}34%,62%{transform:rotate(-12deg)}48%,76%{transform:rotate(7deg)}}
 @keyframes wave{0%,20%,84%,100%{transform:rotate(0)}34%,55%{transform:rotate(-74deg)}43%,66%{transform:rotate(-46deg)}}
 @keyframes left{0%,20%,80%,100%{transform:rotate(0)}34%,56%{transform:rotate(14deg)}}
 @keyframes flash{0%,18%,78%,100%{opacity:0;transform:translateY(8px)}35%,58%{opacity:1;transform:translateY(-4px)}}
 @keyframes nod{0%,100%{transform:rotate(0)}35%,60%{transform:rotate(-3deg)}47%{transform:rotate(1deg)}}
 </style>
 <g class="pose">${art}</g><g class="stars">${fx}</g>`
}
