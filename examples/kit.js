const $=s=>document.querySelector(s)
const poseNames=['日常','专注','庆祝','好奇','休息','重试']
const common={paper:'画布',ink:'正文',sub:'辅助文字',accent:'品牌高亮',action:'主操作',on:'按钮文字'}
const status={focus:'焦点',success:'成功',caution:'警告',danger:'错误'}
const specs={
 leafnote:{
  title:'森页 · 小苔',story:'叶脉连成书脊，蜗牛带着一顶小叶帽，陪孩子记录雨后的发现。',hero:'#154934',copy:'#fff9dc',glow:'#b7d979',
  pose:'保持叶帽、壳纹和触角的比例',line:'圆头 1.75 → 2 px',
  action:'一片叶子，记下一天',steps:['轻触收录，小苔抬头庆祝。','叶片在 740 ms 内飞入周历，第五天亮起。','撤销时取消飞行，周历恢复到四天。'],
  type:'宋体标题 × 无衬线正文',spec:['标题 28 / 35 px，字重 900。正文 15 / 26 px。','卡片圆角 25 px。叶尖用于图鉴、周历和选中态。','底栏图标 22 px，主操作高 54 px。']
 },
 foldtime:{
  title:'刻页 · 折折',story:'把纸张折角变成沙漏，让计时、暂停和保存都有清晰的提示。',hero:'#c5fa67',copy:'#17231b',glow:'#e0d7ff',
  pose:'保持沙漏腰线、纸张折角和流沙',line:'方头 1.75 → 2 px',
  action:'一次保存，三处同步',steps:['继续计时，折折翻身，刻度开始转动。','暂停后保存，周合计和周五柱高同步更新。','新记录滑入首行，计时器清零，保存按钮禁用。'],
  type:'系统字体 × 等宽数字',spec:['标题 36 / 47 px，正文 15 / 21 px。','计时数字 44–68 px，使用等宽字体。','卡片圆角 22 px。双栏间距 20 px，窄屏改为单栏。']
 }
}
function show(){
 const id=location.hash==='#foldtime'?'foldtime':'leafnote', data=catalog[id], s=specs[id]
 const href=path=>id+'/'+path
 function asset(path,name,inverse=false){
  return '<a class="'+(inverse?'inverse':'')+'" download="'+id+'-'+path.split('/').pop()+'.svg" href="'+href(path+'.svg')+'"><img alt="" src="'+href(path+'.svg')+'">'+name+'</a>'
 }
 function panel(mode,title,note,contents){
  const p=data.colors[mode]
  return '<div class="panel" style="--bg:'+p.paper+';--fg:'+p.ink+'"><b>'+title+'<em>'+note+'</em></b>'+contents+'</div>'
 }
 function colors(mode,map){
  const p=data.colors[mode]
  return '<div class="colors">'+Object.entries(map).map(([key,label])=>'<div><div class="sample" style="background:'+p[key]+'"></div><span>'+label+'</span><code>'+p[key].toUpperCase()+'</code></div>').join('')+'</div>'
 }
 function glyphs(mode){
  return '<div class="icon-row">'+data.icons.map(g=>{
   const pair=['off','on'].map((state,i)=>{
     const path=href('icons/'+mode+'/'+g.id+'-'+state+'.svg')
     return '<a href="'+path+'" download="'+id+'-'+mode+'-'+g.id+'-'+state+'.svg" title="下载 '+g.name+(i?'选中':'默认')+'"><img src="'+path+'" alt="'+g.name+(i?'选中':'默认')+'"></a>'
   }).join('')
   return '<div><div class="icon-pair">'+pair+'</div>'+g.name+'</div>'
  }).join('')+'</div>'
 }
 document.querySelectorAll('nav a').forEach(a=>{
  if(a.hash==='#'+id)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 })
 for(let key of ['hero','copy','glow'])document.body.style.setProperty('--'+key,s[key])
 $('#edition').textContent=data.en+'   /   Brand UI'
 $('h1').textContent=s.title
 $('#story').textContent=s.story
 $('#star').href=$('#star img').src=href('ip/joy.svg')
 $('#star img').alt='下载'+data.mascot+'庆祝形象'
 $('#demo').href=href('index.html')
 $('#night').href=href('index.html?night')
 $('#palette').href=href('tokens.json')
 $('#css').href=href('tokens.css')
 $('#poseNote').textContent=s.pose
 $('#poses').innerHTML=data.poses.map((key,i)=>asset('ip/'+key,poseNames[i])).join('')
 $('#swatches').innerHTML=panel('day','浅色','Light',colors('day',common))+panel('night','深色','Dark',colors('night',common))
 $('#iconNote').textContent='24 × 24　 /　'+s.line+'　 /　点击图标下载 SVG'
 $('#icons').innerHTML=panel('day','浅色','左侧默认 · 右侧选中',glyphs('day'))+panel('night','深色','左侧默认 · 右侧选中',glyphs('night'))
 $('video').pause()
 $('#movie').href=$('video').src=href('motion.mp4')
 $('#action').textContent=s.action
 $('ol').innerHTML=s.steps.map(text=>'<li>'+text+'</li>').join('')
 const list=[['ip/front','正面'],['ip/side','侧面'],['ip/back','背面'],['ip/avatar','头像'],['mark','独立图标'],['brand/mono','单色'],['brand/white','反白',true],['brand/horizontal','横版'],['brand/reverse','深底横版',true],['brand/avatar-end','头像在右'],['brand/avatar-top','头像在上'],['ip/motion','循环动效']]
 $('#marks').innerHTML=list.map(a=>asset(...a)).join('')
 $('#spec').innerHTML='<div class="panel" style="--bg:white;--fg:#15291b"><h3>'+s.type+'</h3>'+s.spec.map(line=>'<p>'+line+'</p>').join('')+'</div><div>'+['day','night'].map(mode=>panel(mode,mode==='day'?'浅色状态':'深色状态','',colors(mode,status))).join('')+'</div>'
}
onhashchange=show
show()

document.addEventListener('click',event=>{
 const anchor=event.target.closest('a[download]')
 if(!anchor||event.defaultPrevented||location.protocol!=='file:')return
 const path=anchor.getAttribute('href')
 const data=downloads[path]
 if(data===undefined)return
 event.preventDefault()
 const ext=path.split('.').pop()
 const type={svg:'image/svg+xml',css:'text/css',json:'application/json'}[ext]
 const url=URL.createObjectURL(new Blob([data],{type}))
 const file=document.createElement('a')
 file.href=url
 file.download=anchor.download||path.replaceAll('/','-')
 file.click()
 setTimeout(()=>URL.revokeObjectURL(url),30000)
})
