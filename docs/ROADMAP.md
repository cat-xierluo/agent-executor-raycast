# Agent Executor 项目路线图

> Last updated: 2026-11-17
> 本文是 Agent Executor Raycast Extension 的发展路线图，记录已完成功能和未来计划。

## 项目愿景

打造一个高效、智能的通用 Raycast 扩展，让用户能够通过简洁的界面快速调用任何 Claude Code 项目的 AI 命令和技能，实现文件的智能处理和自动化操作。

## 当前进展概览

- **✅ 核心功能完成**: 命令列表、文件选择、命令执行已实现
- **✅ 多项目支持**: 支持最多 5 个项目目录，命令显示来源项目
- **✅ 工作目录修复**: 命令在其所属项目目录中执行，正确处理依赖
- **✅ 配置系统完善**: Raycast 配置页面，支持自定义项目目录和 Claude CLI 路径
- **✅ DevonThink 集成**: 支持 DevonThink 2/3 文件选择和导出
- **✅ 统计功能上线**: 命令执行统计已集成到运行状态界面
- **✅ 通用化重命名**: 扩展重命名为 "Agent Executor"，适用于任何 Claude Code 项目
- **✅ 关键问题修复**: 完成任务状态读取和监控系统的所有关键缺陷修复
- **✅ 扩展入口与执行稳定性修复**: 修复 Raycast 命令图标、类型检查和后台执行转义问题
- **✅ DSH Bot Workspace 迁移**: 支持 `~/.dsh/bot/workspace/` 动态选择、递归技能扫描与运行目录切换
- **🔄 持续优化中**: 用户体验和稳定性持续改进

## 阶段状态速览

| 阶段                        | 目标摘要                           | 当前进度   | 状态      |
| :-------------------------- | :--------------------------------- | :--------- | :-------- |
| **阶段一：MVP 核心**        | 基础命令执行、文件选择、多项目支持 | 6/6 完成   | 🟢 已完成 |
| **阶段二：DevonThink 集成** | 支持 DevonThink 文件操作           | 4/4 完成   | 🟢 已完成 |
| **阶段三：日志与监控**      | 基础日志系统和状态监控             | 10/10 完成 | 🟢 已完成 |
| **阶段四：关键修复**        | 修复任务状态读取和监控系统         | 8/8 完成   | 🟢 已完成 |
| **阶段五：体验优化**        | 提升用户体验和稳定性               | 7 项已完成 | 🟡 进行中 |

---

## 阶段一：MVP 核心功能 ✅

**目标**: 实现基础的命令列表、文件选择、命令执行功能，以及多项目支持和配置系统

### 任务清单

| 任务           | 描述                                                                                                     | 状态 | 完成时间   |
| :------------- | :------------------------------------------------------------------------------------------------------- | :--- | :--------- |
| 命令扫描和管理 | 自动扫描 `.claude/commands/` 目录，读取命令 frontmatter 元数据，支持命令的图标、描述、分类展示和状态管理 | ✅   | 2026-01-08 |
| 文件选择功能   | 支持 Finder 选中文件获取，文件路径验证和处理，多文件选择支持，文件路径展示优化                           | ✅   | 2026-01-08 |
| 命令执行引擎   | Claude Code CLI 集成，命令参数构建和传递，进程管理和输出捕获，执行结果反馈                               | ✅   | 2026-01-08 |
| 用户界面       | 命令列表展示，搜索和筛选功能，快捷键支持，加载状态提示                                                   | ✅   | 2026-01-08 |
| 多项目支持     | 支持配置最多 5 个项目目录，命令显示来源项目，自动记录每个命令所属的项目目录，动态查找命令项目目录        | ✅   | 2026-01-11 |
| 配置系统       | Raycast preferences 配置页面，支持自定义项目目录和 Claude CLI 路径，目录验证功能，Worktree 支持          | ✅   | 2026-01-11 |
| 工作目录修复   | 命令在其所属项目目录中执行，确保能正确读取命令依赖（如 @include 文件），扩展接口添加 projectDir 字段     | ✅   | 2026-01-11 |

### 验收标准

- ✅ 能够扫描并展示所有 Claude 命令
- ✅ 支持选择文件并执行命令
- ✅ 命令执行成功并显示结果
- ✅ 用户界面流畅易用
- ✅ 支持多个项目目录配置和切换
- ✅ 命令在正确的项目目录中执行
- ✅ 配置系统易用且提供清晰错误提示

---

## 阶段二：DevonThink 集成 ✅

**目标**: 深度集成 DevonThink，支持直接从 DevonThink 选择文件

### 任务清单

| 任务            | 描述                                                                                  | 状态 | 完成时间   |
| :-------------- | :------------------------------------------------------------------------------------ | :--- | :--------- |
| DevonThink 检测 | 自动检测 DevonThink 安装，支持 DevonThink 2 和 3，版本兼容性处理                      | ✅   | 2026-01-08 |
| 文件选择集成    | 获取 DevonThink 选中文件，处理 `x-devonthink-item://` URL，文件信息展示（名称、路径） | ✅   | 2026-01-08 |
| 文件导出功能    | 检测文件是否在 `.fseventsd/no_index` 路径，自动导出到临时目录，临时文件清理机制       | ✅   | 2026-01-11 |
| 前端应用检测    | 自动判断前端应用（Finder/DevonThink），智能切换文件获取方式，文件来源标识             | ✅   | 2026-01-08 |

### 验收标准

- ✅ 能够从 DevonThink 获取选中文件
- ✅ 正确处理 DevonThink URL 和路径
- ✅ 自动导出不可访问的文件
- ✅ 支持 DevonThink 2 和 3

---

## 阶段三：日志与监控系统 ✅

**目标**: 完善日志记录、运行状态监控和执行统计功能

### 已完成任务

| 任务           | 描述                                                                                    | 状态 | 完成时间   |
| :------------- | :-------------------------------------------------------------------------------------- | :--- | :--------- |
| 日志时间本地化 | 修复 UTC 时间显示问题，改为本地时间，修复开始/结束时间计算错误，批量修复历史日志文件    | ✅   | 2026-01-11 |
| 执行统计功能   | 创建统计模块，记录执行次数、成功率、执行时间，集成到运行状态界面                        | ✅   | 2026-01-11 |
| 清空历史功能   | 清空所有历史记录（⌘⇧Delete），智能保留正在运行的任务，清理所有日志类型                  | ✅   | 2026-01-11 |
| 单个任务操作   | 终止进程（⌘K），强制标记为失败（⌘⇧K），任务列表和日志详情页操作按钮                     | ✅   | 2026-01-11 |
| 日志详情优化   | 使用 Detail.Metadata 组件结构化展示，Emoji 图标直观显示状态，日志统计信息和相对时间显示 | ✅   | 2026-01-11 |
| 历史管理       | 历史记录计数显示，支持单个删除和批量清空，历史记录持久化存储                            | ✅   | 2026-01-11 |
| 日志查看器     | 日志内容实时展示，运行中任务自动刷新（2秒），日志元数据展示（PID、退出码、时长）        | ✅   | 2026-01-11 |
| 日志系统统一   | 统一 JSONL 格式，所有日志事件包含完整 PID 信息                                          | ✅   | 2026-01-11 |
| 运行状态监控   | 多因子进程状态检测，准确判断任务真实状态                                                | ✅   | 2026-01-11 |
| 日志完整性     | completion 事件 100% 记录，任务状态准确显示                                             | ✅   | 2026-01-11 |

### 验收标准

- ✅ 日志实时记录到文件，包含完整 PID 信息
- ✅ 运行状态准确显示（运行中/完成/失败），无僵尸进程误判
- ✅ 日志内容完整可查看，completion 事件正确记录
- ✅ 统计数据准确记录，基于统一的 JSONL 日志系统

---

## 阶段四：关键修复 ✅

**目标**: 修复任务状态读取和监控系统的严重缺陷，确保系统稳定可靠运行

### 已完成任务

| 任务                | 描述                                                                               | 优先级  | 状态 | 完成时间   |
| :------------------ | :--------------------------------------------------------------------------------- | :------ | :--- | :--------- |
| 日志系统统一化      | 将分散的 JSONL + Run logs + index files + errors.log 统一为单一 JSONL 格式         | 🔴 最高 | ✅   | 2026-01-11 |
| PID 信息修复        | 修复 executing 事件中 PID 丢失问题，确保所有日志事件包含完整 PID 信息              | 🔴 最高 | ✅   | 2026-01-11 |
| 多因子进程检测      | 实现多指标进程状态检测：process.kill(pid, 0) + 日志文件 + 目标文件时间戳 + ps 输出 | 🔴 最高 | ✅   | 2026-01-11 |
| 僵尸进程处理        | 正确识别和清理僵尸进程，避免误判任务状态                                           | 🔴 最高 | ✅   | 2026-01-11 |
| Completion 事件修复 | 修复缺失的 completion 事件，确保任务完成后正确记录结束状态                         | 🔴 最高 | ✅   | 2026-01-11 |
| 日志读取逻辑更新    | 更新所有日志读取模块（status.tsx, logs.tsx 等），适配统一 JSONL 格式               | 🟡 高   | ✅   | 2026-01-11 |
| 防御性错误处理      | 为日志写入操作添加 try-catch 保护，防止日志系统故障影响主流程                      | 🟡 高   | ✅   | 2026-01-11 |
| 日志轮转机制        | 实现 JSONL 格式，支持日志轮转和文件大小控制                                        | 🟢 中   | ✅   | 2026-01-11 |

### 验收标准

- ✅ 所有日志事件包含完整 PID 信息
- ✅ 任务状态准确显示（运行中/完成/失败），无僵尸进程误判
- ✅ JSONL 日志格式统一，数据不分散
- ✅ completion 事件 100% 记录，无遗漏
- ✅ 日志系统具备防御能力，异常情况下不崩溃
- ✅ 日志文件格式可控，支持长期运行

---

## 阶段五：体验优化 🟡

**目标**: 提升用户体验，优化性能和稳定性

### 已完成任务

| 任务                            | 描述                                                                                | 优先级 | 状态 | 完成时间   |
| :------------------------------ | :---------------------------------------------------------------------------------- | :----- | :--- | :--------- |
| Session ID 捕获                 | 在后台和可视化模式中捕获 Claude Code session ID，支持会话恢复功能                   | 🔴 高  | ✅   | 2026-01-11 |
| 可视化模式实现                  | 使用 AppleScript 在 Terminal 窗口中显示命令执行过程，支持调试和实时输出查看         | 🔴 高  | ✅   | 2026-01-11 |
| 任务队列与并发控制              | 新增队列模块，支持配置最大并发数，超限自动排队，队列持久化到磁盘                    | 🔴 高  | ✅   | 2026-05-01 |
| 移除 5 分钟超时                 | 移除 CLI 执行的超时限制，避免误杀长任务，改为依赖进程自然退出                       | 🟡 中  | ✅   | 2026-05-01 |
| 扩展入口与执行稳定性修复        | 修复 Raycast 命令图标、manifest checkbox 字段、后台执行转义、PID 取消和状态误判问题 | 🔴 高  | ✅   | 2026-05-20 |
| Hermes 模型选择与记忆修复       | 支持含多段斜杠的模型名，明确传递 provider，重开保留选择并避免旧值覆盖               | 🔴 高  | ✅   | 2026-10-23 |
| DeepSeek Harness 后端与会话回看 | 新增 DSH headless 后端、模型配置继承、Session ID 记录与 Desktop 回看验证            | 🔴 高  | ✅   | 2026-10-29 |
| DSH Bot Workspace 迁移          | 动态扫描和选择 `~/.dsh/bot/workspace/`，递归读取 bot skills 并切换运行目录          | 🔴 高  | ✅   | 2026-11-17 |
| DSH 无头会话实时归组           | 用 `dsh-session-adopt` 让外部 headless 会话免重启出现并自动归入对应 Workspace   | 🔴 高  | ✅   | 2026-11-18 |
| DSH 无人值守任务不再被打断      | 子进程独立进程组 + 文件型输出，Raycast 回收不再杀任务；中断后自动续跑一次        | 🔴 高  | ✅   | 2026-11-27 |
| DSH 技能调用提示词精简          | 只给技能目录路径，不再注入 SKILL.md 全文；同时避免误读技能备份目录                | 🟡 中  | ✅   | 2026-11-28 |
| DSH 运行中状态不再永久挂起        | 进程已死即结算，并回读会话日志判定真实成功/失败                                | 🔴 高  | ✅   | 2026-11-29 |

### 已完成专项

#### DSH-02：DSH Bot Workspace 迁移与智能选择（2026-11-17）

- 来源：用户要求将 Raycast 扩展整体迁移到 DeepSeek Harness bot workspace，并支持后续多个 bot workspace 选择。
- 状态：✅ 已完成；实施 owner：本会话 Codex，独立工作树 `dsh-bot-workspaces`，主目录在途技能改动保持原样。
- 范围：新增 DSH workspace 扫描、持久化与二级菜单；DSH 技能扫描支持平铺、分类与符号链接布局；自由指令、技能直执行与排队回放统一使用选中 workspace。未修改 bot workspace 内技能和 DSH 模型配置。
- 验收清单：
  - [x] `info-assistant` 实际目录扫描到 65 个 `SKILL.md`，包含平铺符号链接与分类子目录。
  - [x] 假 DSH_HOME 单测验证 workspace 发现、默认选择、持久化与路径解析。
  - [x] DSH 既有回归覆盖 argv/stdin、UTF-8、final 完整性、失败路径与两条执行入口。
  - [x] `npm run typescript`、`npm run build` 通过；`npm run dev` 已触发 Raycast 开发版重载。
  - [x] 真实 Raycast 自由指令在 `info-assistant` 调用 DSH 成功，返回 `{"workspace":"info-assistant","skills":72}`；Raycast 技能树为 65 项，差异来自 workspace 内历史 `skills-copy-backup-20261115` 也含可读 `SKILL.md`，按设计不进入技能菜单。
  - [x] 更新 CHANGELOG 与本路线图。
- 运行配置：Raycast 偏好 `dshBin` 已更新为 `/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh`（版本 `0.2.2-rc.3`）；首次真实调用暴露最小 PATH 缺失 `dirname`，已在 DSH 子进程环境中补齐 `/usr/bin:/bin` 并复测成功。
- 桌面回看：外部 DSH headless 会话落盘后，不会实时注入已打开 Desktop；实测前端 `Cmd+R` 不触发重建索引，完整退出并重开 DSH 后，失败会话 `session-1993479e-9a63-4d69-ba8f-57b723036d4d` 与新验证会话均出现在「未分组」。状态页已提供带确认的「重启 DSH 显示无头会话」动作。
- 失败结算：该失败运行的 DSH 子进程成为僵尸进程且 stdout 管道被保留，导致 `close` 事件不触发；`executeDsh` 增加 `exit` 兜底结算并补充孤儿管道回归。

**验收证据（2026-11-17）**

- 真实调用：run `run_20261117_222502750_1253_uzpd`，session `session-87818f62-3ed6-4f9c-8a8b-3741f8aaaad2`，工作目录为 `info-assistant` bot workspace，耗时 30.331 秒，状态 `completed/success`。
- 实际输出：`{"workspace":"info-assistant","skills":72}`。该统计覆盖整个 workspace（含历史备份）；Raycast 菜单只扫描 `skills/`，显示 65 个可用技能。
- PATH 回归：`node scripts/test-deepseek.cjs` 增加 DSH 子进程必须包含 `/usr/bin:/bin` 的断言，继续覆盖 argv/stdin、UTF-8、final 完整性、失败路径与两条执行入口。

#### DSH-01：DeepSeek Harness 后端与会话回看（2026-10-29）

- 来源：用户要求将扩展适配 DeepSeek Harness，并核验无头执行产生的会话能否在 Web/Desktop 中显示。
- 状态：✅ 已完成；执行与集成 owner：本会话 Codex，独立工作树 `deepseek-harness-backend`。
- 基准：本机 main `26d60de95c81b90dbb210b385106201d81a49fcd`，包含尚未推送的 Hermes 修复；远端 main `34cdc2b4978108d8992e0fc922bcf102fce36115`。保留主目录所有既有技能改动。
- 范围：新增 DSH 后端选择、配置、技能输入、JSON 事件解析、队列透传、日志会话 ID；核验 Desktop 可见性并记录实时同步与回看边界。不迁移历史会话、不修改全局模型路由。
- 验收清单：
  - [x] 无头、流式及排队执行使用 DSH 原生参数并保留会话 ID。
  - [x] 处理非零退出、缺少 final、截断事件及带空格路径。
  - [x] 真实 DSH 调用成功；Desktop 中定位并打开对应会话。
  - [x] 现有回归、类型检查及构建通过，完成 Raycast 重载与代表性交互。
  - [x] 更新本卡、CHANGELOG 和使用说明，披露未验范围。

**验收证据（2026-10-29）**

- 真实调用：`RAYCAST_DSH_NATIVE_OK`（session `session-d85dda4c-5386-4220-8a9e-b2bc3c81bf65`）；Raycast 最小 `PATH=/usr/bin:/bin` 复测返回 `RAYCAST_DSH_PATH_OK`（session `session-17374311-a4ea-4c4b-8d8f-11860223abfe`）。
- Desktop：刷新页面后，`只回复两个字：OK，不要调用任何工具` 出现在 `legal-skills / 未分组`；打开后可见原问题、`OK` 回复与“已完成，用时 2 秒”。CLI `0.2.1-rc.2`，Desktop `0.2.1-rc.3`。
- 回归：`node scripts/test-deepseek.cjs`、`node scripts/test-hermes-execution.cjs`、`node scripts/test-hermes-model.cjs`、`npm run typescript`、`npm run build` 通过；`npm run dev` 已触发 Raycast 开发版重载。

#### DSH-03：DSH 无头会话实时归组（2026-11-18）

- 来源：用户要求外部 headless 会话无需重启即可在桌面端出现，并可按 bot workspace 自动归组。
- 状态：✅ 已完成；实施 owner：本会话 Codex，工作树沿用 `dsh-bot-workspaces`。
- 范围：只改本机 DSH desktop profile 的插件装配与配置；未改 Raycast 扩展代码，未改 bot workspace 内技能与模型配置。
- 根因：Desktop 的 `cwd → Workspace` 索引与浏览器会话目录都只在启动时建立一次，外部 headless 写入是冷写入，不发 `session/created`，因此既不实时出现也不自动归组。
- 验收清单：
  - [x] 调研 166 个市场插件，确认无现成的会话列表自动刷新插件后先自研原型验证可行。
  - [x] 安装并实测 `dsh-session-adopt` 0.3.1：`session-adopt` 行在 Loader 中 `active=2`。
  - [x] 真实无头会话在 CLI 完成后 3 秒内出现在侧栏，并归入 `info-assistant` 而非「未分组」。
  - [x] 停用自研插件后重跑回归，归组仍成功（CLI 完成后 15 秒内归组），证明不依赖自研插件。
  - [x] 侧栏截图取证：`info-assistant` 分组展开后含 `DSH 201117 归组验证` 等新会话，「同步会话 / 导入会话」按钮在位。
- 运行配置：`~/.dsh/profiles/desktop/cordis.patch.yml` 覆盖 `session-adopt` 行，`pollIntervalMs: 300000`；自研 `dsh-session-autorefresh` 已从依赖、bundles 与 patch 三处完全移除。
- 遗留边界：`session-adopt` 归组走 `workspace.attachSession()`，只覆盖 cwd 已注册的工作区；新建 cwd 会按 `autoCreateWorkspaces: true` 自动建组。跨 harness 导入为快照语义，外部会话后续追加的轮次不会同步。

#### DSH-04：DSH 无人值守任务不再被 Raycast 回收打断（2026-11-27）

- 来源：用户反馈 DS Bot 的会话「能启动但中途已停止」，要求查清真正被终止的原因并一次性跑完。
- 状态：✅ 已完成；实施 owner：本会话 Codex，工作树沿用 `dsh-bot-workspaces`。
- 范围：只改 DSH 执行器的进程启动方式与中断收尾；未改模型配置、bot workspace 技能与桌面端插件。
- 根因：`executeDsh` 用 `spawn` 启动子进程但未 `detached`，与 Raycast 命令进程同组；Raycast 关闭命令界面时整组发 SIGTERM，DSH 走优雅关闭，Agent 被 dispose，落盘 `turn/end {"kind":"aborted","reason":{"kind":"disposed"}}`，在途工具调用变 `ABORTED_BEFORE_DISPATCH`。
- 排除项（均有实测）：`session-adopt` 无停会话代码路径；任务跑到一半点「同步会话」仍正常完成；11-17 插件安装前就有同签名中断；从 shell 直接启动的运行从未中断。
- 验收清单：
  - [x] 用 SIGTERM 实测复现同一日志签名，确认中断来自外部终止信号。
  - [x] 统计近 14 天 8 条 Raycast 启动会话：7 条首轮 `aborted`，唯一 `completed` 的那台是从 shell 启动的探针。
  - [x] 子进程 `detached` 后，整组 SIGTERM 杀掉父进程，任务仍跑完 7 步并写出 `turn/end completed` + `REAL_LONG_DONE`。
  - [x] 对运行中的子进程发 SIGTERM，扩展自动用 `--session-id` 续跑同一会话并返回成功。
  - [x] `node scripts/test-deepseek.cjs`（含新增独立进程组断言、`disposed` 用例、续跑断言）、`npm run typescript`、`npm run build` 通过；`npm run dev` 已触发 Raycast 重载。
- 遗留边界：父进程被杀后，本次运行的状态记录无人结算，状态页需等下次刷新按日志/进程存活度对账；`detached` 子进程若被单独 kill 其 PID，其子任务（如 bash）可能残留。

#### DSH-05：DSH 技能调用提示词精简（2026-11-28）

- 来源：用户查看会话 `session-f74f0e7e-8eff-44e1-a74f-dcd08a65a89e` 的首条消息后，指出初始命令过长——整份 `SKILL.md` 被拼进了提示词。
- 状态：✅ 已完成；实施 owner：本会话 Codex，独立工作树 `dsh-skill-path`（稀疏检出 src/scripts/docs），主目录保持不动。
- 范围：只改 DSH 执行器的技能提示拼装与对应回归；未改其他后端（Hermes/Claude Code/CodeBuddy）的技能注入方式，未改 bot workspace 技能内容。
- 现状核对：该会话首条 `user/message` 7131 字符，其中技能全文约 6000 字符；`executeDsh` 通过 `options.skillFile` 读取 `SKILL.md` 全文并拼入提示词。
- 验收清单：
  - [x] 新增 `buildDshSkillHint()`：只给技能名、技能目录与「不要使用副本或备份」的约束。
  - [x] 回归新增「提示词不含正文」与「技能提示长度上限」断言，原断言同步调整。
  - [x] 真实调用：首条消息 358 字符（原 7131），`success: true`，回复 `compress.py`。
  - [x] 路径核对：该会话工具序列为 `skill` → `glob(指定目录)` → `read(skills/video-compressor/SKILL.md)`，只读正式目录，未触碰备份目录。
  - [x] `node scripts/test-deepseek.cjs`、`npm run typescript`、`npm run build` 通过。
- 附带修掉的隐患：`skills-copy-backup-20261115/video-compressor/` 与正式 `skills/video-compressor/` 内容不同（`SKILL.md` 12189 vs 11165 字节，`compress.py` 14841 vs 13904 字节）；模型自行 glob 时曾命中备份目录。指明目录后已不复现。
- 遗留边界：技能若被移出该目录则提示词会指向失效路径；工作区内若存在同名技能副本，仍以扩展选中的 `skillFile` 为准。
- Lint：`npm run lint` 仍因既有 `select-profile.tsx`、`devonthink.ts` 格式问题失败并保留 19 条既有警告；DSH 新增文件在修复 `prefer-const` 后无 lint error。

#### DSH-06：DSH 运行中状态不再永久挂起（2026-11-29）

- 来源：用户截图指出状态页「运行中 (4)」长期不结束，多个任务挂 21–35 小时。
- 状态：✅ 已完成；实施 owner：本会话 Codex，独立工作树 `agent-executor-dsh-status`（主目录保持不动）。
- 范围：只改状态判定与新增回归；未改执行流程、模型配置与技能内容。
- 根因：DSH 子进程改为独立进程组后，Raycast 命令进程被回收时不再有人写结束事件；而状态页对 DSH 后端完全跳过 PID 检测（当时为避开"进程刚退出、事件还没写入"的竞态），于是任务永久留在运行中。
- 验收清单：
  - [x] 核实 4 条卡住的 run：2 个进程为 `<defunct>` 僵尸、2 个已消失，对应 DSH 会话实际为 `completed`/`aborted`。
  - [x] `isProcessAlive` 判定本身正确（4 个 PID 全部返回 false），问题在调用方跳过检测。
  - [x] DSH 恢复 PID 检测，以「进程已死 + 超过 60 秒宽限期」结算，避开竞态。
  - [x] 结算前回读会话日志的 `turn/end` 权威结果：实际跑完的标「成功」，其余标「失败」。
  - [x] zstd 解码器按绝对路径定位——Raycast 扩展 PATH 只有 `/usr/bin:/bin`，直接调用 `zstdcat` 会静默失效（第一版修复在 shell 通过、界面仍显示失败的原因）。
  - [x] 界面实测：运行中 4 → 0，已完成 (2)、失败 (2)，与真实会话结果一致。
  - [x] 新增 `scripts/test-dsh-status.cjs`：已死的 detached 子进程必须结算、活着的必须保持运行。
  - [x] `node scripts/test-deepseek.cjs`、`test-dsh-status.cjs`、`test-hermes-execution.cjs`、`test-hermes-model.cjs`、`npm run typescript` 通过。
- 遗留边界：结算依赖会话日志存在且可解码；日志缺失时按失败处理。会话被归档后回查同样失效。
- UI：主目录版本重载后显示 `Agent Executor · DeepSeek Harness`，DSH 技能扫描为 39 项；在 Raycast 内选择“自由指令”实际执行成功，状态页显示成功、11 秒、PID 2331、退出码 0 与完整 Session ID。
- 边界：外部 headless 进程不会实时推送进度到已连接 Desktop；需刷新/重连后在相同工作区查看。`dsh://open` 只能聚焦 Desktop，不能直达指定会话。可视化 Terminal 模式不支持 DSH。
- 交付状态：候选 `86d5ca2`/`c53a1c5` 已按窄采用流程进入 main（`b8c3827`，超时声明修复 `24de049`）；主目录原有未提交技能改动保持原样。主目录实测 `RAYCAST_UI_DSH_OK` 成功（session `session-43bddca5-0655-4792-99e6-1090765e1244`，11 秒，exit 0），状态页可见 Session ID、退出码和复制动作。

### 进行中任务

| 任务                | 描述                                                                                  | 优先级 | 状态      | 预计完成 |
| :------------------ | :------------------------------------------------------------------------------------ | :----- | :-------- | :------- |
| 环境变量与配置支持  | 支持通过 `--settings` 参数指定配置文件，支持自定义环境变量传递，实现 LLM 端口配置集成 | 🔴 高  | 🟡 规划中 | -        |
| Session ID 日志集成 | 将 session ID 保存到 JSONL 日志，在状态页面显示，支持从历史记录恢复对话               | 🔴 高  | ⚪ 待开始 | -        |

### 计划任务

| 任务             | 描述                                                                                         | 优先级 | 状态      | 预计完成 |
| :--------------- | :------------------------------------------------------------------------------------------- | :----- | :-------- | :------- |
| LLM 配置端口集成 | 在 Raycast 配置中添加 LLM 端口设置，通过 settings.json 文件传递给 Claude Code                | 🔴 高  | ⚪ 待开始 | -        |
| 文件选择自动更新 | 当在 Finder 或 DevonThink 中选择新文件后，Raycast 界面自动更新显示新选中的文件，无需手动刷新 | 🔴 高  | ⚪ 待开始 | -        |
| 无头模式性能优化 | 禁用非必要 hooks（SessionStart hook 等），优化环境变量传递，减少启动开销                     | 🔴 高  | ⚪ 待开始 | -        |
| 可见模式性能优化 | 优化终端窗口启动速度，减少 AppleScript 执行延迟，改进进程监控机制                            | 🟡 中  | ⚪ 待开始 | -        |
| 错误处理增强     | 更友好的错误提示，自动重试机制，错误恢复建议，异常情况处理                                   | 🟡 中  | ⚪ 待开始 | -        |
| 命令执行进度条   | 实时显示命令执行进度，提升用户体验                                                           | 🟢 低  | ⚪ 待开始 | -        |
| 详细状态提示     | 提供更详细的状态提示信息，让用户了解当前执行情况                                             | 🟢 低  | ⚪ 待开始 | -        |
| 快捷操作优化     | 优化快捷键和操作流程，提升操作效率                                                           | 🟢 低  | ⚪ 待开始 | -        |
| 界面响应速度提升 | 优化界面渲染逻辑，提升响应速度                                                               | 🟢 低  | ⚪ 待开始 | -        |

### 验收标准

- 命令执行响应时间 < 2秒
- 日志查看加载时间 < 1秒
- 错误提示清晰易懂
- 用户满意度 > 4.5/5

---

## 阶段六：高级配置功能 ⚪

**目标**: 提供灵活的配置选项，支持高级用户自定义 Claude Code 行为

### 计划功能

#### 1. 配置文件支持

**技术方案**:

- 在 Raycast preferences 添加可选的 "Claude Settings 文件路径" 配置项
- 支持 JSON 文件路径或 JSON 字符串两种格式
- 使用 Claude CLI 的 `--settings` 参数传递配置

**配置文件示例** (`claude-settings.json`):

```json
{
  "dangerouslySkipPermissions": true,
  "maxTokens": 8192,
  "model": "claude-sonnet-4-5-20250929",
  "verbose": false
}
```

**实现方式**:

```typescript
// 后台模式
const settingsParam = settingsPath ? `--settings "${settingsPath}"` : "";
const bashCommand = `cd "${projectDir}" && "${claudeBin}" --print ${settingsParam} --output-format json "${prompt}"`;

// 可视化模式
const scriptContent = `#!/bin/bash
cd "${projectDir}"
"${claudeBin}" --print ${settingsPath ? '--settings "' + settingsPath + '"' : ""} --output-format json "${prompt}"
`;
```

#### 2. LLM 端口配置

**应用场景**:

- 支持本地部署的 LLM 服务（如通过 Ollama、LM Studio 等）
- 支持自定义 API 端点
- 支持企业内网 LLM 服务

**配置方式一: 通过环境变量**

```typescript
const child = spawn("/bin/bash", ["-c", bashCommand], {
  cwd: projectDir,
  env: {
    ...process.env,
    ANTHROPIC_API_URL: customApiUrl, // 自定义 API 端点
    ANTHROPIC_API_KEY: apiKey, // API 密钥
  },
});
```

**配置方式二: 通过 settings.json**

```json
{
  "apiUrl": "http://localhost:11434/v1",
  "model": "claude-3-sonnet",
  "headers": {
    "Authorization": "Bearer custom-token"
  }
}
```

#### 3. 自定义环境变量

**Raycast 配置界面**:

- 添加 "自定义环境变量" 文本框（支持多行）
- 格式: `KEY=value`，每行一个
- 示例:
  ```
  ANTHROPIC_API_URL=http://localhost:11434/v1
  ANTHROPIC_API_KEY=sk-custom-key
  DEBUG=true
  ```

**实现代码**:

```typescript
interface Preferences {
  // ... 现有配置
  customEnvVars?: string; // 自定义环境变量（多行文本）
}

function parseEnvVars(envString?: string): Record<string, string> {
  if (!envString) return {};

  return envString
    .split("\n")
    .filter((line) => line.trim() && !line.startsWith("#"))
    .reduce(
      (acc, line) => {
        const [key, ...valueParts] = line.split("=");
        if (key && valueParts.length > 0) {
          acc[key.trim()] = valueParts.join("=").trim();
        }
        return acc;
      },
      {} as Record<string, string>,
    );
}

// 使用
const customEnv = parseEnvVars(prefs.customEnvVars);
const child = spawn("/bin/bash", ["-c", bashCommand], {
  env: { ...process.env, ...customEnv },
});
```

### 任务清单

| 任务              | 描述                                   | 优先级 | 状态      |
| :---------------- | :------------------------------------- | :----- | :-------- |
| Settings 文件支持 | 支持通过 `--settings` 参数传递配置文件 | 🔴 高  | ⚪ 待开始 |
| 自定义环境变量    | 在 Raycast 配置中支持自定义环境变量    | 🔴 高  | ⚪ 待开始 |
| LLM 端口配置      | 支持配置本地 LLM 服务端点              | 🔴 高  | ⚪ 待开始 |
| 配置文件模板      | 提供常见配置场景的模板文件             | 🟡 中  | ⚪ 待开始 |
| 配置验证          | 验证配置文件格式和参数有效性           | 🟡 中  | ⚪ 待开始 |

### 验收标准

- ✅ 支持通过配置文件自定义 Claude Code 行为
- ✅ 支持配置本地 LLM 服务端点
- ✅ 支持自定义环境变量传递
- ✅ 配置错误时提供清晰的错误提示
- ✅ 兼容所有现有功能（后台模式、可视化模式）

---

## 技术债务

### 需要重构和修复的部分

| 任务                 | 描述                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 优先级    | 状态        |
| :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------- | :---------- |
| Worktree 兼容性      | 通过配置页面设置项目目录，支持 worktree 开发；日志目录仍需优化为相对路径                                                                                                                                                                                                                                                                                                                                                                                                                                              | 🟡 中     | 🟡 部分完成 |
| 代码结构优化         | 组件拆分细化，工具函数模块化，类型定义完善，测试覆盖提升                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 🟡 中     | ⚪ 待开始   |
| 日志系统改进         | 日志轮转机制，日志压缩存储，日志清理策略，日志性能优化                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 🟡 中     | ⚪ 待开始   |
| 状态管理             | 引入状态管理库（如 Zustand），统一状态更新机制，缓存策略优化，状态持久化                                                                                                                                                                                                                                                                                                                                                                                                                                              | 🟡 中     | ⚪ 待开始   |
| 错误处理完善         | 网络错误处理，文件权限错误提示，超时处理优化，异常恢复机制                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 🟡 中     | ⚪ 待开始   |
| Hermes 会话状态回读  | Hermes 后端执行后 Raycast 侧显示"(无输出)"且状态失真（见下）                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 🟠 高     | ⚪ 待开始   |
| 扩展侧完成路径不可靠 | 无头模式关窗即杀扩展进程，`await` 之后的 HUD/toast/记账全部丢失；统计已改由 PID 侦测补写兜底（2026-10-16），但完成通知、流式收尾仍依赖进程存活。方向：把"完成后要做的事"全部下沉到状态侦测层，或改用 `launchCommand` 后台命令承接                                                                                                                                                                                                                                                                                     | 🟡 中     | 🟡 部分完成 |
| Hermes 技能加载方式  | **已于 2026-10-17 切换完成**：可寻址时走 `-s` 原生预加载（Hermes 写 system prompt，自带目录/支撑文件清单/config），不可寻址回退全文嵌入。探测见 `src/utils/hermesSkills.ts`，决策在 spawn 前完成（回退二次 spawn 会写两条 executing 事件、污染计数并让 PID 侦测误判）。`code-video` 原为 `private-skills` 同级目录、未装进任何 profile，`-s` 取不到——已软链进 `~/.hermes/profiles/info-assistant/skills/code-video`（Hermes 认技能必须有 SKILL.md，该文件一度在工作区被删，已从 HEAD 还原）。复扫 60 技能、零同名冲突 | ✅ 已完成 |

### Hermes 会话状态回读（2026-09-14 实测记录）

**现象**：Hermes 后端（含 profile 模式）执行 skill 后，Raycast 运行日志显示"(无输出)"、进程 `<defunct>`，但 Hermes 侧会话实际仍在正常运行并产出（实测案例：会话跑了 1h+、233 条消息、117 次工具调用、OCR 完整跑完，最后收尾正常——Raycast 侧却早已报无输出）。

**根因**（两层）：

1. **30 分钟超时不适用 Hermes**：`EXEC_TIMEOUT_MS = 30 * 60 * 1000` 按 Claude Code 一次调用的预期设定。Hermes 是带完整工具链的 agent 循环（117 次工具调用很正常），长任务轻松超 30 分钟。超时后 Raycast resolve 超时错误并 SIGKILL，但 hermes 子进程的内部状态已持久化在 Hermes 侧，继续跑完——两边状态就此分叉。
2. **无会话状态回读**：Hermes 的会话落在其 state.db（`~/.hermes/state.db` 或 profile 的 `~/.hermes/profiles/<name>/state.db`，sessions 表含 `message_count / tool_call_count / last_activity_at / ended_at`）。Raycast 只看子进程 stdout 生命周期，从不回读会话库——子进程死后无法知道"会话其实还活着/已完成/产出在哪"。

**修复方向**：

- [ ] Hermes 后端超时独立可配（偏好 `hermesTimeoutMinutes`，默认放宽到 120min；或 0=不限）
- [ ] 执行完成后从 Hermes 会话库回读状态：用 `--pass-session-id` 拿到的 session_id 查 `sessions` 表，展示 `message_count / tool_call_count / last_activity`；超时被杀的 run 定期回查 `ended_at` 判定真实完成时间
- [ ] 状态页对 Hermes run 增加"会话仍在后台运行"的中间态，而不是直接判死
- 注意 profile 模式下查库要用对应 profile 的 state.db（HERMES_HOME 注入了哪个就查哪个）

---

## 进度日志

### 2026-10-23

- **用户反馈闭环：模型选择不生效且无法记忆**。真实选择值 `magpie/minimax-code/MiniMax-M3.1-Flash` 含两个 `/`，旧白名单将其清空，导致保存空值且执行不带模型参数，继续使用默认 GLM。现允许安全的多段模型路径，以首个 `/` 拆开 provider 和完整模型名；所有执行入口共用参数转换。空文件表示明确跟随默认，旧存储仅在文件缺失时迁移；迁移和快速切换不再覆盖新选择。
- **插件内执行复核**：首次从自由指令按钮运行测试，虽然返回成功，却产生 Claude 会话 `c44829d9-dc3c-4b56-82b4-a6978b36e8a0`。已移除自由指令未使用的后端覆盖参数，并显式包裹按钮回调，确保使用当前所选后端；增加真实自由指令函数的回调参数回归测试。
- **修复后插件内实测通过**：页面保持 MiniMax 选择，运行无文件的自由指令后返回 `RAYCAST_HERMES_MINIMAX_OK`；扩展日志记录成功，会话 `20261023_173953_6e7a7d` 在 Hermes profile 数据库中的模型为 `minimax-code/MiniMax-M3.1-Flash`，来源为 `cli`。模型记忆与页面到 Hermes 的执行链均已核验；真实终端窗口和排队后回放仅做参数级验证。
- **验收证据**：`node scripts/test-hermes-model.cjs` 覆盖规范化、持久化、默认与迁移竞态；`node scripts/test-hermes-execution.cjs` 覆盖后台/流式实际 spawn 参数、默认参数及终端脚本。`npm run typescript`、`npm run build` 通过，`npm run dev` 已成功构建并重载。Raycast 实际下拉选中 MiniMax，退出命令并重新进入仍显示 `minimax-code/MiniMax-M3.1-Flash`，同步文件保存完整选择值。真实 Hermes 调用 exit 0 返回 `MODEL_SELECTION_OK`，只读核验会话 `20261023_170145_97cd46` 的模型字段为 `minimax-code/MiniMax-M3.1-Flash`。
- **检查限制**：全量 `npm run lint` 未通过，原因包括未修改的 `package.json` 作者 `maoking` 在 Raycast 用户接口返回 404，以及 `select-profile.tsx`、`devonthink.ts`、`hermesProfile.ts`、`skills.ts` 的既有格式问题；ESLint 无错误，保留既有快捷键警告。命令日志保存在隔离 worktree 的 `scripts/261023 *.log`，不提交运行日志。

### 2026-10-21

- **PR #14 独立 review 回应（5 项修复）**：① `package-lock.json` 同步 `yaml`（`npm ci` 干净安装此前会挂——本机 `~/.npmrc` 配了 `package-lock=false` 所以本地从未暴露）；② 模型选择值白名单校验（读入/转换两个入口，杜绝注入字符进入可视化终端 bash 脚本）；③ 合并语义实测校准——HERMES_HOME 指向 profile 后 Hermes 不读主配置（`sub2api` 实测静默回落 zai 报 400），profile 自带 `providers` 段时以其为权威；④ `hermes skills list` 同名多份视为不可寻址（防 `-s` Ambiguous 失败）；⑤ stats PID 补记点写前重读 runId（防 commands/status 双进程双计）。

### 2026-10-20

- **Hermes 模型选择（主界面常驻下拉）**：主列表搜索栏右下角 `List.Dropdown` 常驻选择器，选定后所有执行路径后台自动携带 `-m provider/model`。清单合并读取（profile 未定义 providers 时退回主配置，此前只读 profile 侧导致只显示默认项），新增 `yaml` 依赖与 `hermesModel.ts`；config.yaml 增删模型后重开命令或 `Cmd+R` 即动态重读；持久化 `~/.hermes/active-model` 双写（跨会话记忆），与 backend/profile 快路径同款；`QueuedTask` 透传 `hermesModel`，排队回放不丢。仅 Hermes 后端生效。

### 2026-10-17

- **`code-video` 装进 Hermes profile**：软链到 `~/.hermes/profiles/info-assistant/skills/code-video`，`-s code-video` 实测解析成功（此前它不在任何 profile，`-s` 取不到，只能靠 code-livephoto 正文里的 `../code-video/` 相对路径）。前置修复：该技能的 `SKILL.md` 曾被误删（工作区 `D` 状态，HEAD 中完好），已从 HEAD 还原并校验哈希。
- **清理 C 波归档里的悬空软链**：`archive/261016_CLC-040-C波/skills-{old,new}/code-video` 是指向活动技能目录的软链而非冻结副本，使 `os.walk` 收进两份同名 code-video；已删除这两个软链（不删数据）。技能树复扫：60 技能、零同名冲突、archive 零残留。
- **Hermes 技能加载切换为 `-s` 原生预加载**（可寻址时）：新增 `hermesSkills.ts` 探测 + `buildHermesArgs` 支持 `-s`，决策置于 spawn 前（回退二次 spawn 会写两条 executing 事件、污染计数并让 PID 侦测误判）；实测 code-livephoto / code-video 均走 `-s` 成功，不存在名立即 `Unknown skill(s)`，与模型侧失败可区分。

### 2026-10-16

- **技能列表使用次数与排序修复**：排序逻辑本身正确，问题在数据源——`stats.json` 自 8/12 起未再写入（无头模式关窗杀进程，`await` 后的 `recordExecution` 不执行）。`status.ts` 的 PID 侦测补写 completed/failed 时同步记账；`invalidateSkillsCache()` 连带失效 stats/log 缓存，三条执行 `finally` 路径执行后立即刷新；`extractCommandName` 放宽字符集。
- **列表可读性**：使用次数 accessory 始终显示（0 弱色 + tooltip）；描述截断 80 字、全文进 tooltip。
- **无头前置指令精简重写**：从"最高优先级覆盖一切"的压制式长文压缩为 3 行，核心只保留"用户不盯运行、一次跑完"的立场：不提问取默认值并注明假设，技能里"先询问"步骤直接处理，已配置外部服务视为已授权，删除/覆盖原文件默认写新文件代替；`package.json` 偏好说明同步精简。
- **技术债新增**：扩展侧完成路径不可靠（见上表）。

### 2026-05-01

- **任务队列与并发控制**: 新增队列功能，支持配置最大并发数（默认 5），超出自动排队
  - 新增 `src/utils/taskQueue.ts` 模块，基于 JSON 文件持久化队列
  - 队列在窗口关闭/重开后自动恢复，24 小时超时清理过期任务
  - 技能列表显示队列位置和取消排队操作
  - 状态页面新增"排队中"分区
- **移除 5 分钟超时**: 移除 `executeClaudeCommand` 的 5 分钟超时限制，避免误杀长任务
- **性能优化**: devonthink 异步化、skills 缓存、runningCount 缓存
- **文档更新**: 将 CLAUDE.md 纳入版本控制，更新重载说明为 `npm run dev` 自动重载

### 2026-01-11

- **重大重构**: 扩展重命名为 "Agent Executor"，成为通用工具
  - 从 AutoWeave 专用工具转变为适用于任何 Claude Code 项目的通用执行器
  - 所有接口和变量名从 `AutoWeave*` 重命名为 `Agent*` 或 `project*`
  - 移除硬编码的默认项目目录，要求用户在首次使用时配置
- **多项目支持**: 完成多项目目录功能
  - 支持配置最多 5 个项目目录，统一展示所有项目的命令
  - 每个命令显示其来源项目，方便区分和管理
  - 自动提取项目名称（从目录路径）
  - 验证所有配置的目录是否有效
- **配置系统**: 添加 Raycast preferences 配置页面
  - 支持用户自定义项目目录（解决硬编码路径问题）
  - 支持自定义 Claude CLI 可执行文件路径
  - 添加目录验证功能，确保配置的目录包含 `.claude/commands/`
  - 为扩展分发做好准备
- **工作目录修复**: 修复命令执行时的工作目录问题
  - 命令现在在其所属的项目目录中执行，确保能正确读取命令依赖（如 `@include` 文件）
  - 修复前所有命令都在第一个配置的项目目录中执行，导致某些命令无法找到其依赖文件
  - 扩展 `CommandMetadata` 接口，添加 `projectDir` 字段记录命令所属项目目录
  - 创建 `findCommandProjectDir()` 辅助函数，动态查找命令所属的项目目录
- **动态命令系统**: 删除硬编码的单个命令文件
  - 删除 `preprocess.tsx`, `proposal.tsx`, `search.tsx`, `router.tsx` 四个硬编码命令文件
  - 所有命令现在完全通过 `commands.tsx` 动态读取和执行
  - 统一了命令执行方式，提升了系统的一致性和可维护性
- **Worktree 支持**: 通过配置页面支持 Git Worktree 开发工作流
- **命令界面优化**: 去除命令描述中的冗余信息
  - 去除命令描述中的项目名称括号
  - 因为右侧 accessories 已经显示项目来源，描述中的括号内容显得冗余
  - 界面更简洁，信息展示更清晰
- **图标多样性优化**: 完成命令图标多样性改进
  - 扩展图标库从 10 个到 70+ 个不同的图标
  - 实现双层匹配机制：关键词语义匹配 + 哈希随机绑定
  - 添加 50+ 个关键词映射规则，覆盖常见命令类型
  - 显著降低命令列表中图标的重复率，提升视觉识别度
- **🔴 关键问题识别**: 发现任务状态读取和监控系统的严重缺陷
  - PID 信息在 executing 事件中丢失
  - 数据分散在 JSONL + Run logs + index files + errors.log 多个文件中
  - 缺少 completion 事件，导致任务无法正确标记为完成
  - 僵尸进程检测失效，误判任务状态
  - 日志系统缺乏防御性错误处理
- **📋 修复方案制定**: 完成详细的日志系统重构计划
  - 创建统一的 JSONL 格式规范
  - 设计多因子进程检测机制
  - 制定分阶段实施策略（4个子阶段）
  - 识别所有需要更新的代码位置
- **✅ 阶段三、四完成**: 日志系统和关键缺陷修复全部完成
  - 实现统一的 JSONL 格式，所有日志事件包含完整 PID 信息
  - 实现多因子进程检测机制（process.kill + 日志文件 + 文件时间戳 + ps输出）
  - 修复 completion 事件缺失问题，任务状态准确显示
  - 添加防御性错误处理，系统稳定可靠
  - 支持日志轮转，长期运行稳定
- **✅ 可视化模式实现**: 完成 Terminal 窗口显示功能
  - 使用 AppleScript 在新的 Terminal 窗口中执行 Claude Code 命令
  - 支持实时查看命令执行过程和完整输出
  - 在配置中添加"后台运行模式"开关，支持调试场景
  - 窗口保持打开，方便用户查看完整日志
- **✅ Session ID 捕获**: 实现会话 ID 提取和显示
  - 后台模式：使用 `--output-format json` 捕获 session_id，保存在执行结果中
  - 可视化模式：在 Terminal 窗口中显示 session_id 和恢复命令提示
  - 更新 `ClaudeExecutionResult` 接口，添加 `sessionId` 字段
  - 为后续会话恢复功能奠定基础
- **📋 环境变量与配置规划**: 规划 Claude Code 配置文件支持
  - 发现 Claude CLI 支持 `--settings` 参数指定配置文件
  - 支持通过环境变量传递自定义配置
  - 规划在 Raycast 配置中添加配置文件路径选项
  - 计划实现自定义环境变量传递功能

### 2026-01-08

- **重大进展**: 完成 DevonThink 3 集成修复
- **功能新增**: 添加附加留言功能
- **文档完善**: 记录所有已实现功能

---

## 里程碑规划

| 版本   | 预计时间   | 主要目标                                         | 状态      |
| :----- | :--------- | :----------------------------------------------- | :-------- |
| v0.1.0 | 2026-01-10 | MVP 核心功能完成                                 | ✅ 已发布 |
| v0.1.1 | 2026-01-11 | DevonThink 3 集成修复                            | ✅ 已发布 |
| v0.1.2 | 2026-01-11 | 日志和统计功能完善                               | ✅ 已发布 |
| v0.2.0 | 2026-01-11 | 多项目支持、配置系统、工作目录修复、通用化重命名 | ✅ 已发布 |
| v0.3.0 | 2026-01-11 | 任务状态读取和监控系统关键缺陷修复               | ✅ 已完成 |
| v0.4.0 | 待定       | 阶段五体验优化任务                               | ⚪ 未开始 |

---
