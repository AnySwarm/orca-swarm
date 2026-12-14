import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {resolve} from 'node:path'

const root = resolve(import.meta.dirname, '..')
const read = path => readFileSync(resolve(root, path), 'utf8')
const manifest = JSON.parse(read('orca-plugin.json'))

test('the optional panel keeps a single sandboxed surface', () => {
  assert.equal(manifest.execution, 'sandboxed-ui')
  assert.deepEqual(manifest.capabilities ?? [], [])
  assert.deepEqual(Object.keys(manifest.contributes), ['panels'])
  assert.equal(manifest.contributes.panels.length, 1)
  assert.ok(!manifest.main)
  for (const path of [manifest.icon, manifest.cover.path, manifest.contributes.panels[0].entry])
    assert.ok(existsSync(resolve(root,path)), path)
})

test('docs and panel point to the same release and local links resolve', () => {
  const link = read('src/panel.tsx').match(/https:\/\/share\.orca\.dev\/bots\/share\/[a-z0-9]+/)[0]
  for (const path of ['README.md','README.zh-CN.md','CHANGELOG.md']) {
    const text = read(path)
    assert.ok(text.includes(link) && text.includes(manifest.version), path)
    for (const [,href] of text.matchAll(/\]\(([^)]+)\)/g))
      if (!href.startsWith('https://')) assert.ok(existsSync(resolve(root, href)), href)
  }
  assert.ok(read('scripts/review-atlas.py').includes('Atlas-' + manifest.version + '-source.zip'))
})
