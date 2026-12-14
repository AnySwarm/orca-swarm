"""Build an offline, source-exact review of the distributable Atlas instructions."""
from html import escape
from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
HOME = ROOT / 'distribution/atlas'
OUT = ROOT / 'dist'
FILES = ['SOUL.md', 'skills/orca-swarm/SKILL.md', 'skills/orca-swarm/project.md',
         'skills/swarm-execution/SKILL.md', 'skills/swarm-execution/member.md']
TITLES = ['Atlas 初始身份', 'Atlas 路由与创建项目负责人', 'Project Lead',
          'Item lead 的独立执行技能', '协作成员说明']


def write_entry(archive, name, data):
    entry = ZipInfo(name)
    entry.create_system = 3
    entry.external_attr = 0o100644 << 16
    archive.writestr(entry, data, compress_type=ZIP_DEFLATED)


def render(dest, title, intro, entries):
    sections, links = [], []
    md = [f'# {title}', intro]
    for i, (label, source, body) in enumerate(entries, 1):
        key = f'p{i}'
        links.append(f'<a href="#{key}">{i:02}　{escape(label)}</a>')
        md.extend([f'## {i:02}　{label}', source, '````text\n' + body.rstrip('\n') + '\n````'])
        lines = ''.join(f'<div><span>{n}</span><code>{escape(line)}</code></div>'
                        for n, line in enumerate(body.splitlines(), 1))
        sections.append(f'<section id="{key}"><h2>{i:02}　{escape(label)}</h2>'
                        f'<p>{escape(source)}</p><article>{lines}</article></section>')
    page = """<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><style>
*{{box-sizing:border-box}}body{{background:#f7f8fa;color:#182738;margin:0;font:16px/1.8 system-ui,sans-serif}}
main{{max-width:1080px;margin:0 auto;padding:40px 5vw 90px}}header{{color:#08745f;font-weight:700;letter-spacing:2px}}
h1,h2{{line-height:1.35}}h1{{font-size:30px}}h2{{font-size:22px}}section{{margin-top:48px;scroll-margin-top:24px}}
nav{{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;margin:24px 0}}
a{{color:#125b81;text-decoration:none;padding:8px 12px;border-radius:8px;background:#e8eff5}}
a:hover,a:focus{{background:#d2e6ee}}article{{background:white;border:1px solid #d8e1e9;border-radius:12px;padding:16px 0}}
article div{{display:flex;gap:16px;padding:3px 18px 3px 0;min-height:1em}}div:hover{{background:#eff9f4}}
span{{width:42px;flex-shrink:0;user-select:none;text-align:right;font:13px/2.2 monospace;color:#688095}}
code{{font:15px/1.9 system-ui,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere;min-width:0}}
p{{color:#445568;overflow-wrap:anywhere}}footer{{margin-top:28px}}
@media print{{nav,footer{{display:none}}article{{border:0}}section{{break-before:page}}}}
</style><main><header>ORCA SWARM　/　0.9.1</header><h1>{title}</h1><p>{intro}</p>
<nav>{links}</nav>{sections}<footer><a href="#">回到目录</a></footer></main></html>"""
    dest.with_suffix('.html').write_text(page.format(
        title=escape(title), intro=escape(intro), links=''.join(links), sections=''.join(sections)), encoding='utf-8')
    dest.with_suffix('.md').write_text('\n\n'.join(md) + '\n', encoding='utf-8')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    entries = []
    with ZipFile(OUT / 'Atlas-0.9.1-source.zip', 'w', ZIP_DEFLATED) as archive:
        for name, label in zip(FILES, TITLES):
            data = (HOME / name).read_bytes()
            write_entry(archive, 'atlas/' + name, data)
            entries.append((label, f'{name} · SHA-256 {sha256(data).hexdigest()}', data.decode()))
    fields = ''.join(line for line in entries[1][2].splitlines(keepends=True) if line.startswith('  - --'))
    assert len(fields.splitlines()) == 4
    entries.append(('创建卡片的四个字段', '摘自第 02 节，便于单独核对。', fields))
    render(OUT / 'Atlas-instructions', 'Atlas 分发指令全文',
           '前五节按原文件逐行展示，可按节号与行号批注。第 06 节重复列出创建卡片的四个字段。安装时由 Atlas 追加实际绑定，执行任务时再生成任务书和成员提示。此处不含任何用户记录或本机配置。', entries)

    path = OUT / 'Atlas-0.9.1-source.zip'
    path.with_suffix('.zip.sha256').write_text(f'{sha256(path.read_bytes()).hexdigest()}  {path.name}\n')
