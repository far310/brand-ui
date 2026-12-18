// Three layers per icon: silhouette, detail, optional independent accent.
const leaf = [
 ['explore','观察','M4 19Q2 4 20 3Q22 19 4 19Z','M3 21L16 8M10 14l-1-4M10 14l5 1'],
 ['journal','图鉴','M3 5Q9 3 12 7Q15 3 21 5V19Q15 17 12 21Q9 17 3 19Z','M12 7V21M6 9l3 1M15 10l3-1'],
 ['week','周历','M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Z','M7 3v4M17 3v4M3 10h18M8 15l3 3 5-5'],
 ['snail','小苔','M4 16C1 9 6 6 10 8Q15 9 14 15Q15 15 15 12C14 6 21 6 21 11Q21 13 19 15Q19 17 21 18Q23 21 19 21H5Q0 21 4 16Z','M4 16q6 3 7-2t-4-1q0 2 1 1M16 8l-1-4M20 8l1-4M18 11v.2'],
 ['lens','寻找','M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Z','M16 16l5 5M7 13q-1-6 7-6q0 7-7 6Z'],
 ['camera','拍摄','M4 7h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Z','M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM18.5 10v.1'],
 ['flower','植物','M9 5C9 1 15 1 15 5C20 2 23 8 19 10C24 13 21 18 16 16C16 21 8 21 8 16C3 19 0 12 5 10C1 8 4 2 9 5Z','M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM12 20v2'],
 ['pin','足迹','M12 22C10 20 4 14 4 10a8 8 0 1 1 16 0q0 5-8 12Z','M9 13Q8 7 15 7q1 7-6 6Z'],
 ['save','收录','M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-4Z','M9 10l2 2 4-5'],
 ['rain','雨天','M7 15a4.5 4.5 0 0 1-1-9q1-4 6-4t6 5a4 4 0 0 1-1 8Z','M7 18l-1 2M13 18l-2 4M18 18l-1 2'],
 ['sun','日景','M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z','M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M5 19l1.4-1.4M19 5l-1.4 1.4M19 19l-1.4-1.4'],
 ['moon','夜景','M10 3Q5 17 21 15A9 9 0 1 1 10 3Z','M17 3v7M14 6.5h6']
]
const fold = [
 ['all','总览','M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',''],
 ['design','设计','M4 15L16 3l5 5L9 20l-6 1Z','M13 6l5 5M4 15l5 5'],
 ['chat','沟通','M3 4H21V17H10L4 21V17H3Z','M7 9h10M7 13h6'],
 ['timer','计时','M20 13a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z','M9 2h6M12 2v3M12 13l4-4M18 6l2-2'],
 ['fold','折折','M4 3H20L14 12L20 21H4L10 12Z','M9 7h.2M14.8 7h.2M9 18l3-3 3 3'],
 ['play','开始','M6 3L21 12L6 21Z',''],
 ['pause','暂停','M5 4H10V20H5ZM14 4H19V20H14Z',''],
 ['save','保存','M4 3H15L20 8V21H4Z','M14 3V9H20M8 14l3 3 5-6'],
 ['chart','统计','M3 12h4v9H3ZM10 4h4v17h-4ZM17 8h4v13h-4Z',''],
 ['list','清单','M5 3H16L20 7V21H5Z','M9 12h7M9 16h5M15 3v5h5'],
 ['sun','浅色','M7 7H17V17H7Z','M2 12h2M20 12h2M12 2v2M12 20v2M4 4l1 1M19 19l1 1M4 20l1-1M19 5l1-1'],
 ['moon','深色','M10 3Q7 17 21 14Q20 21 12 21Q3 20 3 12Q3 5 10 3Z','M15 4h5v5h-5Z']
]
export function icons(id,palette,make){
 const soft=id==='leafnote', list=soft?leaf:fold
 for (const [mode,p] of Object.entries(palette)){
  for(const [key,label,shape,line] of list){
   for(const selected of [false,true]){
    const ink=selected?p.selected:p.sub
    const fill=selected?p.fill:'none'
    const svg=`<title>${label} · ${selected?'选中':'默认'}</title>
<g stroke="${ink}" stroke-width="${selected?2:1.75}" stroke-linecap="${soft?'round':'square'}" stroke-linejoin="${soft?'round':'bevel'}">
<path d="${shape}" fill="${fill}"/>${line?'<path d="'+line+'" fill="none"/>':''}</g>`
    make('icons/'+mode+'/'+key+(selected?'-on':'-off'),24,24,svg)
   }
  }
 }
 return list.map(([id,name])=>({id,name}))
}
