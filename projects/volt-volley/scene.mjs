const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r,col,stroke='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,col,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'"/>'
const path=(d,col,stroke='none',w=3)=>'<path d="'+d+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const txt=(s,x,y,n,col)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-weight="900" fill="'+col+'">'+s+'</text>'
const at=(x,y,art,r=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+art+'</g>'
const sky=(c,d)=>'<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient></defs>'+rect(0,0,700,520,'url(#sky)')
const stars=(n,col,depth=510)=>repeat(n,i=>dot((i*317.37)%704,(i*i*72.3+44)%depth,.9+i%3,col))


function scene(s){
 const dark='#180e35',pink='#fa7294',gold='#ffce67',blue='#8cd5ff'
 const px=x=>102+124*x
 let track=''
 if(s.last){
  const [from,a]=s.last
  const bank=a<0||a>4
  let line='M'+px(from)+' 426'
  if(bank)line+='L'+px(a<0?0:4)+' '+(426-284*Math.abs(((a<0?0:4)-from)/(a-from)))
  line+='L'+px(s.x)+' 142 V426'
  track=path(line,'none',gold,4)+'<circle r="14" fill="#fffbd4"><animateMotion dur=".62s" path="'+line+'" fill="freeze"/></circle>'
 }
 return sky(dark,'#621d64')+stars(72,'#fcd7ff')+repeat(5,i=>at(px(i),0,rect(-54,36,108,440,s.t[0]===i?'#fed98033':'#af8cd51c',44)+dot(0,114,44,s.t[0]===i?gold:s.lights.includes(i)?pink:dark,blue,4)+txt(i+1,0,129,42,s.t[0]===i?dark:blue)))+track+(!s.last?dot(px(s.x),418,15,gold):'')+rect(px(s.x)-59,439,118,24,blue,12)+txt('2027',350,310,90,'#ffffff33')+(!s.t.length&&!s.miss?repeat(5,i=>at(px(i),219+i%2*134,repeat(9,j=>at(0,0,rect(0,17,6,39,j%2?blue:pink,3),j*40)))):'')
}

export {scene}
