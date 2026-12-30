import {start,step,won,lost,status,labels} from './rules.mjs'
import {scene} from './scene.mjs'
const $=s=>document.getElementById(s)
let level=0,moves=[],s=start(0)
function render(){
 const ok=won(s),failed=lost(s)
 $('level').textContent='0'+(level+1)+' / 03'
 $('art').innerHTML=scene(s)
 $('status').textContent=ok?(level===2?'All three complete! ':'Stage clear! ')+status(s):status(s)
 $('undo').disabled=!moves.length
 $('advance').hidden=!ok
 $('advance').textContent=level===2?'Replay ↺':'Continue →'
 $('choices').innerHTML=ok?'':failed?'<button id="again">Try again ↺</button>':labels(s).map((name,i)=>'<button data-a="'+i+'" '+(name?'':'disabled')+'><span>'+(i+1)+'</span>'+(name||'—')+'</button>').join('')
 if($('again'))$('again').onclick=restart
 document.body.dataset.phase=ok?'clear':failed?'retry':'play'
}
function go(i){
 if(won(s)||lost(s)||!labels(s)[i])return
 const next=step(s,i)
 if(JSON.stringify(s)!==JSON.stringify(next)){moves.push(s);s=next;render()}
}
function restart(){moves=[];s=start(level);render()}
$('choices').onclick=e=>{
 const b=e.target.closest('[data-a]')
 if(b){go(+b.dataset.a);const focus=document.querySelector('[data-a="'+b.dataset.a+'"]:enabled')||document.querySelector('#choices button:enabled')||$('advance');focus?.focus({preventScroll:true})}
}
$('undo').onclick=()=>{if(moves.length){s=moves.pop();render()}}
$('reset').onclick=restart
$('advance').onclick=()=>{if(won(s)){level=(level+1)%3;restart()}}
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return
 if(/^[1-9]$/.test(e.key))go(+e.key-1)
 if(e.key==='z')$('undo').click()
})
render()
