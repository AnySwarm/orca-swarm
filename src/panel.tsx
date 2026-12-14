import {
  atom, read, set, env, files, shell, Button, Card, Heading, Input,
  Row, Select, Stack, Text, Textarea, Separator
} from 'orca'

const url = 'https://share.orca.dev/bots/share/fe596e95cf8f431ca322fd604aae7671'
const language = atom('')
const mode = atom('review')
const project = atom('')
const goal = atom('')
const criteria = atom('')
const notice = atom('')

function change(field: typeof mode, value: string) {
  set(field, value)
  set(notice, '')
}

export default function Panel() {
  const zh = read(language) ? read(language) === 'zh' : env.locale.startsWith('zh')
  const t = (en: string, cn: string) => zh ? cn : en
  const kind = read(mode)
  const name = read(project).trim()
  const task = read(goal).trim()
  const done = read(criteria).trim()
  const status = kind === 'status'
  const canSave = Boolean(name && (task || status))
  const brief = [
    name && t('Project · ', '项目 · ') + name,
    task,
    status
      ? t('Use existing records only. What is in progress, delivered or independently verified? What needs my decision? Include Item references. Do not start work.',
          '只查已有记录，列出进行中、已交付和已独立验收的事项，附上任务入口和需要我决定的事。不要启动新工作。')
      : kind === 'review'
        ? t('Investigate read-only. Show the evidence, uncertainties and next step. Do not edit files.',
            '只读调查，给出证据、尚不能确定的地方和下一步。不要改文件。')
        : t('Work in an isolated Git worktree. Verify locally and report changes, checks and remaining risks. Do not push or deploy.',
            '在独立 Git 工作树中实施并本地验证。说明改动、检查结果和剩余风险。不要推送或部署。'),
    done && !status && t('Acceptance criteria · ', '验收要求 · ') + done
  ].filter(Boolean).join('\n\n')

  async function openAtlas() {
    try {
      const result = await shell.openExternal(url)
      set(notice, result.opened ? '' : t('Link opening cancelled or unavailable.', '已取消或暂时无法打开链接。'))
    } catch {
      set(notice, t('Open the Atlas link in the project README.', '请从项目 README 打开 Atlas 链接。'))
    }
  }

  async function save() {
    if (!canSave) return
    try {
      const result = await files.saveAs({ suggestedName: 'atlas-brief.md', mimeType: 'text/markdown', data: brief + '\n' })
      set(notice, result.status === 'saved' ? t('Saved locally.', '已保存到本地。') : '')
    } catch {
      set(notice, t('Save failed. Select the draft and copy it manually.', '保存失败，请选中草稿手动复制。'))
    }
  }

  return <Stack gap="md">
    <Row justify="between" align="center" wrap>
      <Heading>{t('Atlas brief', 'Atlas 任务草稿')}</Heading>
      <Button size="sm" variant="ghost" onPress={() => change(language, zh ? 'en' : 'zh')}>
        {t('中文', 'English')}
      </Button>
    </Row>
    <Select label={t('Request', '要做什么')} value={kind} onChange={v => change(mode, v)}
      options={[
        { value: 'review', label: t('Investigate · read only', '只读调查') },
        { value: 'implement', label: t('Implement & verify', '实施并验证') },
        { value: 'status', label: t('Check progress', '追问进度') }
      ]} />
    <Input label={t('Project', '项目')} value={read(project)} maxLength={150}
      placeholder={t('e.g. Docs', '例如，文档站')} onChange={v => change(project, v)} />
    <Textarea label={status ? t('Focus (optional)', '关注点（可选）') : t('Goal', '目标')}
      placeholder={status ? t('Which tasks are blocked?', '哪些工作受阻？') : t('Describe the outcome you want', '描述你想得到的结果')}
      rows={3} maxLength={3500} value={read(goal)} onChange={v => change(goal, v)} />
    {!status && <Input label={t('Acceptance criteria (optional)', '验收要求（可选）')} maxLength={800}
      value={read(criteria)} onChange={v => change(criteria, v)} />}
    {canSave && <Card title={t('Message preview', '消息预览')}><Text>{brief}</Text></Card>}
    <Text muted>{t('Copy the draft into chat or save a file. Nothing is sent automatically.',
      '将草稿复制到聊天，或保存为文件。这里不会自动发送。')}</Text>
    <Row wrap>
      <Button tone="accent" icon="download" disabled={!canSave} onPress={save}>{t('Save Markdown', '保存 Markdown')}</Button>
      <Button variant="ghost" onPress={() => {
        for (const field of [project, goal, criteria, notice]) set(field, '')
        set(mode, 'review')
      }}>{t('Clear', '清空')}</Button>
    </Row>
    {read(notice) && <Text>{read(notice)}</Text>}
    <Separator />
    <Button variant="outline" icon="open-external" onPress={openAtlas}>
      {t('Get the Atlas Bot', '领取 Atlas Bot')}
    </Button>
    <Text size="xs" muted>{t('Already have Atlas? Use your existing chat.', '已有 Atlas 时，直接使用现有聊天。')}</Text>
  </Stack>
}
