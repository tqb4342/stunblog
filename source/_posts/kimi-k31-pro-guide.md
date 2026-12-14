---
title: Kimi K3.1 Pro 实测（2026）：草图变 3D 网页、全球第四，免费就能用
date: 2026-11-20 17:30:00
updated: 2026-11-20 17:30:00
categories: AI工具
tags: [Kimi, K3.1 Pro, 月之暗面, AI工具, AI大模型, 3D建模]
keywords: Kimi K3.1 Pro,Kimi K3.1,kimi k3.1怎么样,K3.1 Pro实测,Kimi 3D建模,K3.1 Pro跑分,Terminal-Bench,Kimi K3.1 Pro价格,kimi k3.1发布,K3.1 Pro Highspeed,免费3D建模AI,Kimi 3D Make,kimi k3.1 pro怎么用,3D Make怎么用,国产大模型,kimi国内直连,不用翻墙的AI,K3.1 Pro和GPT对比
description: Kimi K3.1 Pro 实测：全球智能指数 55 分（发布时第四）、Terminal-Bench 4.0 冲到 65.7，3 万亿参数 1M 上下文，价格约是 GPT-6.2 Astra 的四分之一。实测文字到 Blender 到网页的 3D 建模一条龙、云端 3D Make，以及该不该从 K3 换过来——国内直连、免费额度就能用，网络没配置好也能上手。
top_image: https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/banner-kimi31.webp
photos: [https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/banner-kimi31.webp]
faq:
  - q: "Kimi K3.1 Pro 免费吗？"
    a: "免费。K3.1 Pro 已在 kimi.com 网页版和 Kimi App 同步上线，新模型在免费额度里就能用，3D Make 功能也是免费开放，不需要额外付费开会员。"
  - q: "K3.1 Pro 和 K3 该用哪个？"
    a: "直接用 K3.1 Pro。它是基于 K3 做的后训练升级，代码、Agent、知识类基准全面超过 K3，价格反而便宜三分之一，官网入口也是同一个，没有理由留在旧版。"
  - q: "3D 建模真的不用本地装 Blender？"
    a: "不用。kimi.com 的 3D Make 功能在云端跑，丢一张草图加一句指令，它自己在云端写脚本、建模、渲染、出网页，GLB 文件下载下来可以直接去 3D 打印。想本地精修的再下载 .blend 文件用 Blender 编辑。"
  - q: "K3.1 Pro 能替代 GPT-6 Astra 吗？"
    a: "分场景。3D 建模和终端 Agent 这类任务已经能正面交锋，价格还便宜约 75%；但在部分高难度推理维度，离最强闭源模型仍有差距。国内直连能稳定用是它最大的优势——Astra 需要出海线路，网络没解决的用户，K3.1 Pro 是现实可得的最强档之一。"
  - q: "网络没配置好，能用 K3.1 Pro 吗？"
    a: "能，这正是它对国内用户最大的意义：kimi.com 国内直连，注册就能用，免费额度直接覆盖 K3.1 Pro 和 3D Make，全程不需要任何网络工具。想同时体验 GPT-6.2 Astra 这类海外模型的，先把网络解决了，再看 Windows 或 iPhone 教程。"
related:
  - slug: gpt-62-astra-sol
    text: GPT-6.2 Astra/Sol 发布解读：降价 20%、ARC-AGI-3 首个满分
  - slug: gpt-6-astra
    text: GPT-6 Astra 国内怎么用？能力解读、上车到避坑全指南
  - slug: deepseek-vision-guide
    text: DeepSeek 多模态实测：V4.1 Flash 看图能力、接入教程与价格
  - slug: chatgpt-vpn-guide
    text: ChatGPT 国内使用教程：访问、注册到上手
  - slug: xiaomi-mimo-desktop-guide
    text: 小米 MiMo Desktop 实测：小米版 Codex，邀测免费
---

> 🛠️ 国产模型在智能指数前十头部「没存在感」的沉默期，被 Kimi K3.1 Pro 打破了：**发布时全球第四、Terminal-Bench 4.0 冲到 65.7、草图 40 分钟变 3D 网页**——而且国内直连、免费额度就能用。对还没解决网络问题的读者，这篇尤其值得先看：它是你**不开任何工具就能摸到的最强档之一**。<!-- more -->网络已经配置好的，想横向对比海外旗舰的看 [GPT-6.2 Astra/Sol 发布解读](/gpt-62-astra-sol/) 和 [GPT-6 Astra 全指南](/gpt-6-astra/)。

## 30 秒速答

- **全球智能指数 55 分**，发布时排第四，前代 K3 是 44 分
- **Terminal-Bench 4.0 拿 65.7 分**，终端 Agent 能力第一梯队，距 Opus 5.5 不到 1 个百分点
- 3 万亿参数、100 万上下文，**价格大约是 GPT-6.2 Astra 的四分之一**，比 K3 还便宜三分之一
- 招牌新技能：**文字/草图 → Blender 建模 → 网页一条龙**，实测 40 分钟交活
- **免费额度就能用**，kimi.com 国内直连，3D Make 云端功能免费
- 有高速版 K3.1 Pro Highspeed，输出快 3 倍

## 分数先看懂：三个数字的含义

跑分是门票，得知道每张门票代表什么。

**全球智能指数第 4 名（55 分）**。Artificial Analysis 的综合智能指数，K3.1 Pro 拿 55 分排第四，前面是 GPT-6 Astra、Opus 5.5、Fable 5.1 这些海外旗舰——reddit 上讨论最凶的就是它超越 Fable 5.1 这件事。更狠的是评测机构的另一个判断：**权重一旦发布，K3.1 Pro 将登顶开放权重模型榜首**，开源与顶级闭源的差距从 12 分缩到 3 分。官方确认过完整权重将放出（发布时的口径是两周内），真放出来那天，开放权重榜还得重洗一次。

![Kimi K3.1 Pro 在 Artificial Analysis 智能指数榜单：55 分排全球第四](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/k31_rank_s.webp)

上图就是 Artificial Analysis 的智能指数榜，K3.1 Pro 的 55 分卡在第四位，身后是一排海外旗舰——这个位置此前从没出现过国产模型的名字。补一句时效说明：这是 10 月底发布时的榜单，11 月中 GPT-6.2 Astra 发布后前排更挤了（[GPT-6.2 全解读看这篇](/gpt-62-astra-sol/)），但「国产模型第一次摸到这个位置」的事实不变。

**Terminal-Bench 4.0：从 13 分飙到 65.7 分**。这个测试考察 Agent 在真实终端里独立干活——装环境、跑命令、排错，全是程序员日常。从上一代 13 分到 65.7 分的跳变，意味着「让 AI 自己在命令行里干活」这件事，它已经摸到 Opus 的门框了。

**价格是 GPT-6.2 Astra 的四分之一**。发布时 Artificial Analysis 判断它在三种思考强度下都落在「性能与单任务成本」的帕累托前沿上——翻译成人话：花小钱办大事，性价比怪物。注意时点：11 月 GPT-6.2 Astra 降价 20%（$8/$40）后，这排面被 OpenAI 抢回去一截，但即便如此，K3.1 Pro 的价格仍然是它的四分之一——预算敏感的任务照选不误。

## 实测一：文字 → Blender → 网页，一条龙

这是 K3.1 Pro 主打的新能力：给它一段文字、一张手绘草图或参考图，它推断形状、比例和空间关系，自己写 Blender 脚本建模，再接上 Three.js 出一个能交互的网页。全程不碰 MCP 连接器、不用外部模型库。

输入是一张手绘三视图，纸面上标好了全部尺寸：

![手绘三视图草图：标注翼展 8.0、总长 6.2、总高 2.4（单位米）](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/k31_sketch_s.webp)

实测流程是这样的：这张草图（标注翼展 8.0、总长 6.2、总高 2.4）扔进去，40 分钟后交出来的东西包括：608 行 Blender 脚本、可编辑的 .blend 文件、1.7 MB 的 GLB、一个双击就能打开的网页。**建出来的模型实测尺寸 8.000、6.199、2.400，与草图标注最大偏差 1 毫米**。

过程细节比结果更能说明问题：

- 动手前先试探 Blender 5.2 的新接口，确认了才写正式脚本
- 验收标准直接写成断言：旋翼直径差 1 毫米就不许导出
- 渲染完自己对照草图改了一轮
- 网页做完自己开浏览器截了两张图，确认没问题才交差
- 六项待办清单，自己一项项划掉

终端里的实拍长这样——写网页、起本地服务器、待办逐项划掉，全程没有人工介入：

![K3.1 Pro 终端工作实拍：自己写 viewer 网页、跑静态服务器、逐项完成待办清单](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/k31_model_s.webp)

机身是样条插出来的流线体，座舱玻璃是吸附在机身上的曲面，桨叶带扭转，四个旋翼的倾转层级从 Blender 一路保留到浏览器里——网页上拉滑块，旋翼真的绕支臂往前倒 90°。写到一半时 100 万上下文才用了 6%。

最终交付的网页是个可交互的 3D 配置器：换机身配色、拉倾转滑块，尺寸数据直接标在旁边：

![交付的网页成品：可交互 3D 配置器，支持换色与倾转滑块](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/k31_x3_s.webp)

40 分钟是这张草图的上限，不是它的上限。

## 云端版：3D Make，本地不装 Blender 也能干

上面那条链路听上去还是程序员姿势？kimi.com 和 Kimi App 上线的 **3D Make 功能**把它变成了普通人姿势：

把草图和资料直接丢进 Kimi，说一句「参考这些资料，把它的 3D 模型做出来」，它就在云端开工——同样 40 分钟左右，改脚本、跑重建、发现桨叶转起来不对称就改成半整数转速、CSS 动画暂停不一致就顺手修掉，最后自己开浏览器点一遍，报「无脚本错误或资源缺失」才交版本。

成品能在线预览、一键发布成网页，GLB 下载下来可以直接去 3D 打印，还能导出视频或实况照片发社交平台。不满意在对话里说，它接着改。

![kimi.com 3D Make 界面：左侧对话控制，右侧实时 3D 预览与机身配色面板](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/k31_3dmake_s.webp)

界面就是左边聊、右边转：对话里下指令，右侧窗口实时转模型、换配色、拉倾转滑块，改完直接在同一个窗口里验收。

以前这是建模师、前端、运营三个人的活，现在是一个输入框。

网友的实测也炸出一批：4.92 美元在一款绘画应用里画出肖像；虚幻引擎里建了一座云端宫殿，token 花费不到 10 美元；还有那个审美被夸上天的鹈鹕骑自行车 demo。

![网友实测：4.92 美元让 K3.1 Pro 在网页画板应用里画出人物肖像](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/k31_x1_s.webp)

## 实测二：金融建模，端到端交 Excel

AI 碰金融翻车是老梗了——写摘要凑合，一遇到跨表公式和估值模型就胡言乱语。K3.1 Pro 这次直接把这块硬骨头啃了：

- **OfficeQA Pro v2**（真实金融文档的复杂财务分析）拿下 64.4 分，发布时为该基准最优
- **Frontier Finance**（覆盖标的筛选到盈利分析的整条投资工作流）发布时位列第二

实测里它交出的是一份英伟达财务模型：不是填表，是**带公式联动的完整 Excel**——经营驱动因子可随情景调整，敏感性分析直接呈现对估值的影响，每项假设都有数据支撑。像极了老练的分析师——懂财务逻辑，还懂怎么把公式串成模型。

## 高速版：K3.1 Pro Highspeed

同步推出的还有 K3.1 Pro Highspeed：智商基本不减，输出速度提升约 3 倍。日常问答、轻量任务这类对响应速度敏感的场景用高速版，硬核推理和长任务用标准版，各干各的。

## 该不该用：和海外旗舰怎么选

结论分两半。

**能力上**：3D 建模、终端 Agent、金融建模这些任务已经能和 GPT-6 Astra 正面交锋，部分高难度推理维度离最强闭源模型仍有差距——它不是全能冠军，但把分数、价格和「国内直接能用」放在一起算，是最理性的那个选择。

**现实上**：这才是国产模型真正的护城河。K3.1 Pro 国内直连、免费额度就能用；Astra 和 Opus 得先有稳定的出海线路才能摸到。这也是它对看这个站的读者最实际的意义——**网络还没配置好的，K3.1 Pro 就是现在能直接上手的最强档**。想让家里网络达标的，从 [Windows 网络教程](/windows-internet-guide/) 或 [Mac 网络教程](/mac-internet-guide/)、[iPhone 网络教程](/iphone-open-internet/) 起步；安卓用户看 [安卓教程](/android-internet-guide/)。

两边都想体验做对比的，各家模型按场景怎么选，[AI 工具选型总览](/ai-tools-guide/)有完整对照表；海外模型不用自己折腾账号：[环球巴士](http://cn.goingbus.com/?s=wX0haoloon) ChatGPT 镜像版 28.88 元/月起、Plus 合租 69.88 元/月，新用户首单 9 折，优惠码 `Tanqingbo`；想自己注册官方账号的完整流程看 [ChatGPT 国内使用教程](/chatgpt-vpn-guide/)。

编程党还有一层选择：K3 系属于「国产直连免费路线」的主力——Kimi Code 的 CLI 和 VS Code 插件对标 Claude Code，K3.1 Pro 的 Agent 能力涨上来之后，这条路线的含金量又高了一截。海外工具怎么装的看 [Codex 安装使用指南](/codex-install-guide/) 和 [Claude Code 安装配置教程](/claude-code-install-guide/)，后者还写了 cc-switch 接国产模型的省法。

## 写在最后

K3.1 Pro 这次是真把东西端上来了：发布时全球第四的分数、终端 Agent 第一梯队、3D 建模一条龙、价格砍到 Astra 的四分之一，而且免费额度就能用。国模不是掉队了，是在攒大招。桌面 Agent 这条赛道国产也在挤——小米 MiMo Desktop 邀测期免费干同样的活（建模、网页、PPT），实测在 [小米 MiMo Desktop 邀测指南](/xiaomi-mimo-desktop-guide/)。

对普通用户就一句话——打开 kimi.com 直接试，一张草图丢进 3D Make，40 分钟后你会回来转发的。编程党把 Kimi Code 的模型切到 K3.1 Pro，等同一件事。至于海外旗舰——GPT-6.2 都降价 20% 了，两边都用、按任务选型，才是 2026 年底的正确姿势。
