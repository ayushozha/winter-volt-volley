const start=l=>({x:2,t:[[1,1,2],[4,3,3,4],[2,1,3,4,3]][l],last:null,miss:false,lights:[]})
const labels=()=>['Left','Right','Straight','Bank +2','Bank −2']
const step=(s,i)=>{
 const aim=s.x+[-1,1,0,2,-2][i]
 const x=aim<0?-aim:aim>4?8-aim:aim
 return {x,t:s.t.slice(1),miss:x!==s.t[0],last:[s.x,aim],lights:s.lights.concat(x)}
}
const won=s=>!s.t.length&&!s.miss
const lost=s=>s.miss
const status=s=>won(s)?'Midnight! A perfect rally.':s.miss?'The comet missed. Try another angle.':'Lane '+(s.x+1)+' → Target '+(s.t[0]+1)+' · '+s.t.length+' returns left'

export {start,step,won,lost,status,labels}
