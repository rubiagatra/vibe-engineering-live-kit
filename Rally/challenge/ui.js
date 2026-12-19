'use strict'
const $ = id => document.getElementById(id)
const names = {A:'Ayu', B:'Budi'}
let points = []
const game = window.Rally
function render() {
  const {a,b,winner,server} = game.read(points)
  $('scoreA').textContent = a
  $('scoreB').textContent = b
  $('status').textContent = winner ? names[winner]+' wins' :
    a===b && a>=10 ? 'Deuce' : Math.max(a,b)>=10 && a!==b ?
    'Game point for '+names[a>b?'A':'B'] : a+b ? 'In play' : 'Ready to play'
  for(const p of ['A','B']) {
    $(p==='A'?'left':'right').classList.toggle('winner',winner===p)
    $('tag'+p).textContent = winner===p?'Winner':server===p?'Serving':''
    $('point'+p).disabled = !!winner && game.locked===true
  }
  $('undo').hidden = typeof game.undo !== 'function'
  $('undo').disabled = points.length===0
  $('recap').textContent = points.length ? 'Last point: '+names[points.at(-1)]+'   /   '+points.length+' rallies' : 'Ayu serves first'
}
function record(p){ points=game.award(points,p); render() }
$('pointA').onclick=()=>record('A')
$('pointB').onclick=()=>record('B')
$('preset').onclick=()=>{ points=Array.from('AB'.repeat(10));render() }
$('reset').onclick=()=>{ points=[];render() }
$('undo').onclick=()=>{ if(game.undo) points=game.undo(points); render() }
document.addEventListener('keydown',event=>{
  if(event.ctrlKey || event.altKey || event.metaKey || event.repeat) return
  const key=event.key.toUpperCase()
  if(key==='A'||key==='B') {
    points=[...points,key]
    render()
  }
})
render()
