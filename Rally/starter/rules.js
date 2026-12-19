'use strict'
// The UI supplies an immutable trail of 'A' and 'B' rally winners.
function read(points) {
  const a = points.filter(p => p === 'A').length
  const b = points.length - a
  const winner = a >= 11 ? 'A' : b >= 11 ? 'B' : null
  const server = winner ? null : Math.floor(points.length / 2) % 2 === 0 ? 'A' : 'B'
  return {a,b,winner,server}
}

function award(points,player) {
  if (player !== 'A' && player !== 'B') throw Error('Invalid player')
  return [...points,player]
}

const rules = {read, award}
if (typeof module !== 'undefined') module.exports = rules
if (typeof window !== 'undefined') window.Rally = rules
