const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

// Exercise the actual UI handlers against the IDs in index.html, without a browser.
function openBoard() {
  const source = name => fs.readFileSync(path.join(__dirname, name), 'utf8')
  const elements = {}
  for (const [, id] of source('index.html').matchAll(/\bid="([^"]+)"/g)) {
    elements[id] = {classList: {toggle() {}}}
  }
  const listeners = {}
  const document = {
    getElementById: id => elements[id],
    addEventListener(type, listener) { listeners[type] = listener }
  }
  const sandbox = {window: {Rally: require('./rules.js')}, document}
  vm.runInNewContext(source('ui.js'), sandbox, {filename: 'ui.js'})
  return {
    click(id) {
      const button = elements[id]
      if (!button.hidden && !button.disabled) button.onclick()
    },
    key(key) { listeners.keydown({key}) },
    score() { return elements.scoreA.textContent + '–' + elements.scoreB.textContent },
    el: elements
  }
}

test('a late B key cannot reopen a win or create a phantom rally', () => {
  const board = openBoard()
  board.click('preset')
  board.click('pointA')
  board.key('A')
  assert.equal(board.score(), '12–10')
  assert.equal(board.el.status.textContent, 'Ayu wins')
  assert.equal(board.el.pointB.disabled, true)
  const recap = board.el.recap.textContent
  board.key('B')
  assert.equal(board.score(), '12–10', 'B changed a completed game. Check the input path in ui.js.')
  assert.equal(board.el.status.textContent, 'Ayu wins')
  assert.equal(board.el.recap.textContent, recap)
  assert.equal(board.el.pointA.disabled, true)
  assert.equal(board.el.pointB.disabled, true)
  board.click('undo')
  assert.equal(board.score(), '11–10')
  assert.equal(board.el.tagB.textContent, 'Serving')
  board.key('B')
  assert.equal(board.score(), '11–11')
  assert.equal(board.el.tagA.textContent, 'Serving')
  board.click('pointB')
  board.key('B')
  assert.equal(board.score(), '11–13')
  assert.equal(board.el.status.textContent, 'Budi wins')
  board.key('A')
  assert.equal(board.score(), '11–13')
})
