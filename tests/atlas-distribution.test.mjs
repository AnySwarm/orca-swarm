import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {join,resolve} from 'node:path'
const home=resolve(import.meta.dirname,'../distribution/atlas')
const read=(p)=>readFileSync(join(home,p),'utf8')
const soul=read('SOUL.md')
const instructions=read('skills/orca-swarm/SKILL.md')
const project=read('skills/orca-swarm/project.md')
const lead=read('skills/swarm-execution/SKILL.md')
const member=read('skills/swarm-execution/member.md')
const bundle=[soul,instructions,project,lead,member].join('\n')
test('Atlas opens with the actual roles and starts a native, read-only inventory',()=>{
  const opener=soul.split('\n\n')[1]
  assert.match(opener,/你好，我是 Atlas.*Orca Swarm.*结果.*项目负责人.*不同项目.*进展/)
  assert.match(instructions,/Project Lead.*Item.*执行 lead.*验证/)
  assert.ok(instructions.includes(opener))
  for(const term of ['Getting set up','bot list','environment list','repo list','先接入哪些'])assert.ok(soul.includes(term))
  assert.ok(instructions.indexOf('bot list')<instructions.indexOf('repo list'))
})
test('link release needs only the five portable markdown files',()=>{
  const files=readdirSync(home,{recursive:true,withFileTypes:true}).filter(x=>x.isFile())
  assert.equal(files.length,5)
  assert.ok(files.every(f=>f.name.endsWith('.md')))
  assert.doesNotMatch(bundle,/\/Users\/|\/home\/|\brw[0-9]+\b|atlas\.py|\b[0-9a-f]{8}-[0-9a-f]{4}-|\bctx_|\bmsg_|HUB_HOME|plugin install|\/bin\/atlas/)
})
test('a bot offer must be followed by onboarding and a real execution receipt',()=>{
  for(const term of ['bot create --offer','project.md','SHA-256','--on','技能已核对','实际执行已验证','不重复'])assert.ok(instructions.includes(term))
  for(const term of ['worker-start --item','--environment local','只读调查','worker-release','禁止重复建单','核实全组退出','取消原 Item'])assert.ok(project.includes(term),term)
})

test('Atlas only routes after onboarding, including follow-up questions', () => {
  const daily = instructions.split('## 日常只传消息')[1]
  assert.ok(daily)
  for (const rule of ['不得读项目', '查 Item 列表', '全部委托负责人', '查询用原生 question', '不合成本机链接']) {
    assert.ok(daily.includes(rule), rule)
  }
  assert.doesNotMatch(daily, /bot item (?:list|show|add)|worker-start|worker-release|worker-stop/)
})

test('project chat delivers an answer, with an independently readable fallback', () => {
  for (const rule of ['本轮最后的普通聊天正文','第一句给结论','已有结果不重开任务','不伪造用户消息','完整摘要写入 Item Activity','不要求展开 updates']) {
    assert.ok(project.includes(rule), rule)
  }
})

test('asynchronous work defaults to a separate delivery in the original conversation',()=>{
  for(const md of [instructions,project]){
    for(const term of ['0.9.1','向原用户交付','handoff','请求键','原聊天','事件','静默','item:实际编号']) assert.ok(md.includes(term),term)
    assert.doesNotMatch(md,/只给一句|不超过 60 个汉字|只用一句|只回一行/)
  }
  assert.match(soul,/默认回原对话主动交付/)
  assert.match(instructions,/不反向派单/)
  assert.match(instructions,/不合成本机链接/)
  assert.match(instructions,/--reports .*handoff/)
  for(const term of ['--chat <原聊天ID>','--type handoff','orchestration reply --id 回复原请求','禁止盲目重发','普通查询','失败或取消','原样转给等待者'])assert.ok(project.includes(term),term)
})

test('visible swarm members coordinate directly and retain evidence on teardown',()=>{
  for(const term of ['--surface terminal','最多三人','独立工作树','完整新增消息','直接向同伴','实际采纳','准确绑定','terminal close --terminal','进程退出','禁止隐藏','整合','阶段间','worker_done'])assert.ok((lead+member).includes(term),term)
})

test('routing preserves intent and keeps pending answers separate by origin',()=>{
  for(const term of ['保留用户原话','歧义不要自行补全','以最新用户决定为准']) assert.ok(instructions.includes(term),term)
  for(const term of ['该聊天与待答问题','待答会话分别记录']) assert.ok(project.includes(term),term)
})

test('distribution excludes fixture language, local identities and observed outcomes',()=>{
  assert.doesNotMatch(bundle,/Atlas Trial|Atlas Sandbox|找两个人|找两名同事|报销|三月|财务|论文|\b[a-f0-9]{7,40}\b|Item #\d+|CSV|SWE-bench/i)
})

test('all Items use one portable execution skill, with no hub runtime dependency',()=>{
  assert.match(lead,/^---\nname: swarm-execution\n/)
  assert.match(project,/每个新 Item 都使用同一个执行入口/)
  assert.match(project,/swarm-execution\/SKILL.md 绝对路径/)
  assert.match(project,/不要指定人数、模式、角色、分工/)
  assert.doesNotMatch(project,/worktree create|--surface|最多三人|mailboxes\//)
  for(const file of ['skills/swarm-execution/SKILL.md','skills/swarm-execution/member.md'])assert.ok(instructions.includes(file))
  for(const rule of ['自己完成','主动启动 Swarm','重新评估','不重复创建','投递成功后核对真实 agent 状态','不改全局配置','member.md'])assert.ok(lead.includes(rule),rule)
  assert.doesNotMatch(bundle,/hub (spawn|stop)|bin\/hub|\.orcahub|hub-routing/i)
  assert.match(member,/自行选择/)
  assert.match(member,/主动补位/)
})

test('launch checks stay portable and handover works without commit rights',()=>{
  for(const term of ['启动失败时保留现场','不重复创建','不代答审批','核对基线、补丁范围','不改全局配置']) assert.ok(lead.includes(term),term)
  for(const term of ['不升级权限','基准 SHA','补丁（含新增文件）','校验摘要']) assert.ok(member.includes(term),term)
  assert.doesNotMatch(lead+member,/--dangerously-|--yolo|zsh|别名|参数重复|terminal send|command codex|[0-9a-f]{8}-[0-9a-f]{4}-/i)
})

test('first contact shows how to start, follow up and find visible collaboration',()=>{
  for(const rule of ['真实项目名','Create bot','中途追问','发起聊天','成员工作区','普通文件夹','没有项目','已全部接入','不要把示例当成授权']){
    assert.ok(instructions.includes(rule),rule)
  }
  assert.match(project,/可核验的贡献/)
  assert.match(instructions,/实际贡献或启动失败/)
  assert.doesNotMatch(instructions,/全屏至多七行/)
})

test('welcome uses one example from delegation to follow-up and delivery',()=>{
  const welcome=instructions.split('## 首次欢迎消息')[1].split('## 用户选定项目后自动接入')[0]
  for(const part of ['同一项目','同一件事','不必等','跨项目','怎么验证','直接找负责人','组队','成员工作区','盘点失败','跳过接入步骤'])assert.ok(welcome.includes(part),part)
  const examples=readFileSync(resolve(home,'../../docs/atlas-onboarding.md'),'utf8')
  const opener=soul.split('\n\n')[1]
  const sections=examples.split(/^## /m).slice(1)
  assert.equal(sections.length,3)
  for(const section of sections)assert.ok(section.includes(opener))
  assert.equal(sections[0].split('先接入哪些？').length,2)
  assert.doesNotMatch(sections.slice(1).join('\n'),/Create bot|先接入哪些/)
})
