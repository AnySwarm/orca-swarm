<img src="assets/atlas.png" width="72" alt="">

# Atlas · Orca Swarm

**在一个对话里跟进多个项目。** 告诉 Atlas 你想在哪个项目得到什么结果。它会联系对应的项目负责人，把需要你决定的事情和最终结果带回原聊天。你也可以直接找项目负责人聊细节。

**[领取 Atlas](https://share.orca.dev/bots/share/fe596e95cf8f431ca322fd604aae7671)**　·　[English](README.md)　·　[首次对话示例](docs/atlas-onboarding.md)　·　[指令全文](distribution/atlas)

由 [AnySwarm](https://github.com/AnySwarm) 维护的 Orca 社区项目。日常使用只需领取 Bot。

## 三步开始

1. 在 [Orca](https://orca.dev/download) 中配置好 Codex，添加一个你想接入的项目。
2. 打开上面的分享链接，点 **Open in Orca**，检查角色、两项技能和权限，创建自己的 Atlas。
3. Atlas 自动盘点可见项目和 Bot。选一个项目，有合适的负责人就先核实复用，需要新建时在原生卡片点 **Create bot**。等 Atlas 确认接入后再交给它任务。

试着把下面的项目名换成自己的。

> 先接入文档站和 API。按新手指南试一遍，找出文档和接口第一次对不上的地方，附上复现命令。两个项目都先别改文件。

工作中可以继续追问，也能调整优先级。

> 登录这一步优先。哪些已经交付，哪些真的验证过了？需要我决定什么？

## 工作交给了谁

[Atlas](distribution/atlas/SOUL.md) 按[路由技能](distribution/atlas/skills/orca-swarm/SKILL.md)传递需求与结果。[项目负责人](distribution/atlas/skills/orca-swarm/project.md)长期管理队列，为每件新工作创建原生 Item，派独立的[执行 lead](distribution/atlas/skills/swarm-execution/SKILL.md)处理。

执行 lead 根据任务决定是否组队。需要并行或交叉核验时，[成员](distribution/atlas/skills/swarm-execution/member.md)可以在独立工作树中直接协商、交接改动，最后由执行 lead 整合验证。展开左侧项目查看工作区，点本机 Item 查看任务详情。跨机按主机和编号定位。

- Orca 登记为 Git 的项目支持多人工作树，每队包含执行 lead 最多三人。普通文件夹仅支持只读调查。
- 会话使用你的模型额度，停止后保留工作区和记录。模型、主机与会话状态会影响执行和主动回报。没有收到报告时可让项目负责人核对 Item 证据。
- 技能是行为指令，实际访问能力由你授予的权限决定。合并前请核对改动和检查结果。已在 macOS、Orca 1.4.305 和 Codex 下验证安装。

## 可选的 Atlas Companion

在 Orca 里用中英文起草只读调查、实施验证或进度查询，补上验收要求，把预览复制到聊天，或另存为 Markdown。领取按钮只打开 Atlas 的分享页，安装插件不会自动创建 Bot。

插件使用沙箱面板，不读取项目、不自动发消息，草稿仅暂存在内存中。Orca 会要求确认面板权限。可查看[社区目录收录状态](https://orca.dev/plugins/anyswarm/orca-swarm)，或使用 `orca plugin install AnySwarm/orca-swarm@v0.9.1`，再按提示审阅权限。

分享链接对应固定版本的副本。升级插件不会覆盖已有 Bot。请先查看[更新记录](CHANGELOG.md)，保留仍有在办任务的对话和绑定。

[反馈问题](https://github.com/AnySwarm/orca-swarm/issues/new) · [参与维护](CONTRIBUTING.md) · [MIT 许可证](LICENSE)
