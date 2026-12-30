import test from 'node:test'
import assert from 'node:assert/strict'
import {start,step,won,lost,labels,status} from './rules.mjs'
import {scene} from './scene.mjs'
const solutions=[[0, 2, 1], [3, 0, 2, 1], [2, 0, 3, 1, 0]]
for (const [level,answer] of solutions.entries()){
 test('Finish stage '+(level+1)+' and verify every legal prefix',()=>{
  let s=start(level)
  assert.equal(!!won(s),false)
  for(const a of answer){
   assert.ok(labels(s)[a])
   const original=JSON.stringify(s)
   assert.ok(!lost(s))
   assert.ok(status(s).length>3)
   assert.doesNotMatch(scene(s),/NaN|undefined|Infinity/)
   const next=step(s,a)
   assert.equal(JSON.stringify(s),original)
   assert.notDeepEqual(next,s)
   s=next
  }
  assert.ok(won(s),JSON.stringify(s))
  assert.doesNotMatch(scene(s),/NaN|undefined|Infinity/)
 })
 test('Explore alternate decisions at stage '+(level+1),()=>{
   let pile=[start(level)]
   for(let turn=0;turn<6;turn++){
    const next=[]
    for(const s of pile.slice(0,40)){
      if(lost(s)||won(s))continue
      labels(s).forEach((v,i)=>{
        if(!v)return
        const z=step(s,i)
        assert.ok(status(z))
        assert.ok(!won(z)||!lost(z))
        assert.doesNotMatch(scene(z),/NaN|undefined|Infinity/)
        next.push(z)
      })
    }
    pile=next
   }
 })
}
