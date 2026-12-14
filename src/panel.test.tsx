import { assert, mount, test } from 'orca/testing'
import * as panel from './panel'

test('starts read-only, keeps text local and saves only on request', async () => {
  const view = await mount(panel, { locale: 'en-US' })
  assert.equal(view.find({text: 'Save Markdown'})?.props.disabled, true)
  await view.type({label: 'Project'}, 'Docs')
  await view.type({label: 'Goal'}, 'Check the quickstart')
  await view.type({label: 'Acceptance criteria (optional)'}, 'Include exact commands')
  assert.ok(view.find({text: /Investigate read-only/}))
  assert.deepEqual(view.host.calls, [])
  await view.press({text: 'Save Markdown'})
  const [saved] = view.host.callsOf('files.saveAs') as {data:string}[]
  assert.match(saved.data, /Docs[\s\S]*Check the quickstart[\s\S]*Include exact commands/)
  assert.deepEqual(view.refusals, [])
  await view.press({text: 'Clear'})
  assert.equal(view.find({text: /Check the quickstart/}), null)
  assert.deepEqual(view.errors, [])
  assert.deepEqual(view.warnings, [])
  await view.unmount()
})

test('switching modes keeps user input, avoids carrying acceptance into a check-in', async () => {
  const view = await mount(panel, { locale: 'zh-CN' })
  await view.select({label: '要做什么'}, 'implement')
  await view.type({label: '项目'}, '文档')
  await view.type({label: '目标'}, '检查导航')
  await view.type({label: '验收要求（可选）'}, '附测试')
  assert.ok(view.find({text: /不要推送或部署/}))
  await view.press({text: 'English'})
  assert.ok(view.find({text: /Do not push/}))
  await view.select({label: 'Request'}, 'status')
  assert.ok(view.find({text: /Do not start work/}))
  assert.equal(view.find({text: /附测试/}), null)
  assert.deepEqual(view.host.calls, [])
  assert.deepEqual(view.errors, [])
  await view.unmount()
})

test('only opens the fixed share page on a button press', async () => {
  const view = await mount(panel, { locale: 'en' })
  assert.deepEqual(view.host.calls, [])
  await view.press({text: 'Get the Atlas Bot'})
  assert.deepEqual(view.host.callsOf('shell.openExternal'), [
    {url:'https://share.orca.dev/bots/share/fe596e95cf8f431ca322fd604aae7671'}
  ])
  assert.deepEqual(view.refusals, [])
  await view.unmount()
})
