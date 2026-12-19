'use strict'
// The UI supplies an immutable trail of 'A' and 'B' rally winners.
function read(points) {
  const a = points.filter(p => p === 'A').length
  const b = points.length - a
  const winner = Math.max(a,b) >= 11 && Math.abs(a-b) >= 2 ? (a>b ? 'A' : 'B') : null
  const turns = Math.min(a,b) >= 10 ? points.length - 20 : Math.floor(points.length / 2)
  const server = winner ? null : turns % 2 === 0 ? 'A' : 'B'
  return {a,b,winner,server}
}

function award(points,player) {
  if (player !== 'A' && player !== 'B') throw Error('Invalid player')
  if (read(points).winner) return points
  return [...points,player]
}

function undo(points) {
  return points.slice(0,-1)
}

const rules = {read, award, locked:true, undo}
if (typeof module !== 'undefined') module.exports = rules
if (typeof window !== 'undefined') window.Rally = rules
