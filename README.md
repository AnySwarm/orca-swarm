<img src="assets/atlas.png" width="72" alt="">

# Atlas · Orca Swarm

**One conversation for several projects.** Ask Atlas to route work, check progress and bring decisions back to the chat where you started. Each project has a long-lived lead. Each new task gets its own Orca Item and a separate execution session.

**[Get Atlas for Orca](https://share.orca.dev/bots/share/fe596e95cf8f431ca322fd604aae7671)**　·　[中文指南](README.zh-CN.md)　·　[Read the skills](distribution/atlas)　·　[Releases](https://github.com/AnySwarm/orca-swarm/releases)

A community project by [AnySwarm](https://github.com/AnySwarm). The Bot works on its own. No plugin, server, or checkout required.

## Start with a real project

1. Open [Orca](https://orca.dev/download) with Codex configured. Add a project if you have none yet.
2. [Open the shared template](https://share.orca.dev/bots/share/fe596e95cf8f431ca322fd604aae7671), choose **Open in Orca**, review the role, skills and permissions, then create your copy.
3. Atlas checks visible projects and existing Bots on first launch. Pick one project. Confirm **Create bot** if you need a new project lead. Wait for Atlas to confirm the connection.

Try this with your own project names. The examples below are requests you can send.

> Connect Docs and API. Check whether the quickstart still matches the API. Show the first mismatch and the exact command that reproduced it. Keep both projects read-only.

While that runs, change the scope or check in.

> Prioritize the login step. Which project needs my input? Separate what was delivered from what was verified.

You can also talk directly to the project lead. Open a local Item for details. For a remote Item, use its host and number. If a report is missing, ask the lead for the latest Item evidence.

## Who does the work?

| Role | Responsibility |
| --- | --- |
| [Atlas](distribution/atlas/SOUL.md) · [Routing](distribution/atlas/skills/orca-swarm/SKILL.md) | Connect projects, forward requests and decisions, return results to the original chat. |
| [Project Lead](distribution/atlas/skills/orca-swarm/project.md) | Maintain one project’s queue, create Items and reconcile handoffs, checks and session cleanup. |
| [Item lead](distribution/atlas/skills/swarm-execution/SKILL.md) | Execute, decide whether parallel work helps, integrate changes and verify the result. |
| [Swarm members](distribution/atlas/skills/swarm-execution/member.md) | Work in visible sessions and separate Git worktrees. Coordinate directly through shared Markdown and hand off commits or patches. |

Orca must recognize the project as Git for a team to use separate worktrees. Folder entries support read-only investigation. A lead can work alone or form a team of up to three including itself. Sessions consume your model quota. Stopping a session keeps its worktree and records.

These are agent instructions. Review permissions and verify the actual changes before merging. Delivery and proactive reports depend on the host, model and session state. The template uses Chinese instructions, defaults to Chinese and asks Atlas to follow your language. Tested on macOS with Orca 1.4.305 and Codex.

## Optional · Atlas Companion

<img src="assets/cover.png" width="580" alt="Draft a read-only Docs review with explicit acceptance criteria">

A small English and Chinese brief editor for Orca. Choose a read-only investigation, a change with local checks, or a progress request. Enter your goal and acceptance criteria, then copy the preview into chat or save a Markdown file. **Get the Atlas Bot** opens the same template linked above. Installing the panel alone does not create a Bot.

The panel has no background worker, project access, storage or automatic messaging. Drafts live in memory. Saving a file or opening the template requires a button press. Orca asks for panel approval.

With Orca 1.4.305 or later, review the [manifest](orca-plugin.json) and check the [community listing](https://orca.dev/plugins/anyswarm/orca-swarm) or install directly from this repository.

```sh
orca plugin install AnySwarm/orca-swarm@v0.9.1
```

Review the approval prompt before continuing. The panel is optional even if you use Swarm.

## Inspect, update or contribute

The five Markdown files in [distribution/atlas](distribution/atlas) are the Bot source. A shared Bot is a snapshot. Updating the panel does not change existing Bots. Review the [changelog](CHANGELOG.md) before replacing a copy that has ongoing work.

- [Run checks and prepare a release](CONTRIBUTING.md)
- [Report a problem](https://github.com/AnySwarm/orca-swarm/issues/new) with your Orca version, project type and redacted steps. Keep private conversations, credentials and project paths out of reports.
- [MIT license](LICENSE)
