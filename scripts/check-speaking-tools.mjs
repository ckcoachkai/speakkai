import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync, realpathSync } from 'node:fs'
import path from 'node:path'
import { runInNewContext } from 'node:vm'
import { geoAlias } from './build-geo-alias.mjs'

const built = process.argv.includes('--dist')
const root = path.resolve(built ? 'dist' : 'public')
const read = file => readFileSync(path.join(root, file), 'utf8')

// This is our own static data file. Do not run the application or use a
// browser or network when checking the collection.
const bank = runInNewContext(read('push/questions.js') + '\nSpeak60Questions', {}, { timeout: 2500 })
const totals = Array(13).fill(0)
const families = Array(bank.families.length).fill(0)
const seen = [new Set(), new Set(), new Set()]
const topics = new Set()
for (const { id, family, questions } of bank.themes) {
  assert.ok(id && !topics.has(id), 'Duplicate topic ' + id)
  topics.add(id)
  assert.ok(Number.isInteger(family) && family >= 0 && family < families.length, id)
  const levels = new Set()
  for (const [level, question, translation, hint] of questions) {
    assert.ok(Number.isInteger(level) && level >= 1 && level <= 13, id)
    levels.add(level)
    totals[level - 1]++
    families[family]++
    assert.match(question, /\?$/)
    assert.match(translation, /？$/)
    for (const [index, value] of [question, translation, hint].entries()) {
      const key = value.normalize('NFKC').trim().toLowerCase()
      assert.ok(key && !seen[index].has(key), 'Empty or repeated text in ' + id)
      seen[index].add(key)
    }
  }
  assert.equal(levels.size, 13, 'Missing audience in ' + id)
}
assert.deepEqual(totals, Array(13).fill(100))
assert.ok(families.every(n => n > 0))
const push = read('push/index.html')
for (const id of ['simple', 'harder', 'questions', 'grade-list', 'launch']) {
  assert.ok(push.includes('id="' + id + '"'), id)
}
for (const asset of ['practice.css', 'app.js', 'library.js']) {
  assert.ok(push.includes('./' + asset) && existsSync(path.join(root, 'push', asset)), asset)
}
for (const [, font] of read('push/practice.css').matchAll(/url\("\.\/(fonts\/[^"]+)"\)/g)) {
  assert.ok(existsSync(path.join(root, 'push', font)), font)
}

const original = read('GEO/index.html')
const lower = geoAlias(original)
for (const [base, html] of [['GEO', original], ['geo', lower]]) {
  for (const [, url] of html.matchAll(/(?:href|src)="(\.[^"]+)"/g)) {
    const target = new URL(url, 'https://speakkai.com/' + base + '/').pathname
    assert.ok(target.startsWith('/GEO/') && existsSync(path.join(root, target)), target)
  }
  assert.ok(html.includes('connect-src \'self\'') && html.includes('id="verify"'))
}
if (built) {
  const a = realpathSync.native(path.join(root, 'GEO/index.html'))
  const b = realpathSync.native(path.join(root, 'geo/index.html'))
  assert.equal(read('geo/index.html'), a === b ? original : lower)
  if (a !== b) assert.deepEqual(readdirSync(path.dirname(b)), ['index.html'])
}
const files = readdirSync(path.join(root, 'GEO'), { recursive: true, withFileTypes: true })
for (const f of files.filter(f => !f.isDirectory())) {
  assert.match(f.name, /^(?:(?:main|voice|encode|detector)\.js|symbol\.svg|studio\.css|index\.html|credits\.txt|(?:face_landmarker|hand_landmarker|pose_landmarker_lite)\.task|side\.bin|vision_wasm_(?:nosimd_)?internal\.(?:js|wasm))$/)
}
console.log('Speak60 Q verified across ' + totals.length + ' audiences and ' + topics.size + ' topics. Both Speaker Lens routes use one asset directory.')
