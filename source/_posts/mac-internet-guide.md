---
title: Mac 怎么翻墙（2026）：M 系列芯片从零配置，AI 工具也能用上
date: 2026-12-14 23:00:00
updated: 2026-12-14 23:00:00
categories: 冲浪实践
tags: [Mac, macOS, 翻墙, Clash Verge, 科学上网, Apple Silicon]
keywords: mac翻墙教程,mac科学上网,mac上外网,mac clash verge教程,mac clashx哪个好,apple silicon clash,M1翻墙,mac终端代理,mac git走代理,mac brew install clash,mac用chatgpt,macos翻墙,苹果电脑翻墙,mac梯子,mac vpn怎么弄,clash verge rev mac,mac订阅导入,mac tun模式,mac gatekeeper,mac终端代理设置
description: Mac 怎么翻墙？2026 年最新教程，从确认芯片型号（Apple Silicon 还是 Intel）、下载 Clash Verge Rev、Gatekeeper 放行、导入订阅到开 TUN 让终端和 AI 工具也走代理，M 系列芯片 Mac 从打不开 Google 到用上 Claude Code，一次跑通。
top_image: https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/banner_mac_internet.webp
photos: [https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/banner_mac_internet.webp]
faq:
  - q: "Mac 用什么翻墙软件好？"
    a: "主推 Clash Verge Rev：开源免费、跨平台、社区活跃、支持 TUN 和订阅一键导入。ClashX 更轻量适合只要基础代理的，sing-box 适合想试新协议或自建节点的。新手直接上 Verge Rev，和 Windows 端流程一致，换设备不用重学。"
  - q: "Apple Silicon 和 Intel 怎么区分？装错版本会怎样？"
    a: "左上角苹果菜单 → 关于本机，看「芯片」那行：M1/M2/M3/M4 是 Apple Silicon，选 ARM64 版；显示 Intel Core 就是 x64 版。装错版本可能装上但跑不正常，常见症状是白屏、闪退或节点加载不出来。"
  - q: "提示「无法打开，因为来自身份不明的开发者」怎么办？"
    a: "这是 macOS 的 Gatekeeper 安全机制，Clash Verge Rev 没有苹果开发者签名。解决：系统设置 → 隐私与安全性，向下滚动找到被拦的应用，点「仍要打开」即可。之后不会再拦。"
  - q: "终端不走代理，git 和 brew 很慢怎么办？"
    a: "系统代理只接管走系统网络栈的流量，终端默认不走。两个办法：开 TUN 模式全局接管（推荐，一劳永逸）；或手动 export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897（端口号看 Verge 设置里的混合端口）。"
  - q: "TUN 模式要输入密码，正常吗？"
    a: "正常。TUN 模式要创建虚拟网卡接管全部网络流量，这需要管理员权限，所以第一次开启会弹密码框。输一次就行，之后切换不需要再输。如果反复弹，检查系统设置里是否撤销了它的权限。"
  - q: "Mac 翻墙会影响 iPhone 吗？"
    a: "不会。Mac 上的代理只接管这台 Mac 的流量。但同一份机场订阅可以多设备共用——一枝红杏支持 5 台同时在线，iPhone 上装 Spectre 导入同一条订阅链接即可，流量池共享。"
  - q: "装上了但打不开 Google 怎么办？"
    a: "按顺序排查：先确认系统代理开关已打开（Verge 首页或设置里）；再换个节点优先香港/新加坡/日本；然后更新订阅后重连；都不行去机场官网看公告，节点大面积失效一般是线路在维护。详细排障看 Clash 排障指南。"
related:
  - slug: windows-internet-guide
    text: Windows 翻墙教程（2026）：Clash Verge 从零配置，小白一次跑通
  - slug: iphone-open-internet
    text: iPhone 科学上网教程（2026）：Spectre 下载、订阅导入到一键连接
  - slug: android-internet-guide
    text: 安卓翻墙教程：ClashA 从零配置
  - slug: best-vpn-guide
    text: 翻墙 VPN 实测推荐（2026）：机场怎么选、避坑指南
  - slug: clash-troubleshooting
    text: Clash 排障指南：8 类症状的系统排查法
  - slug: claude-code-install-guide
    text: Claude Code 安装教程：cc-switch 接国产模型免费写代码
---

> 🍎 这篇写给 **Mac 新手**：手上只有一台苹果电脑，想翻墙但不知道从哪下手。从确认芯片型号、下载 Clash Verge Rev、Gatekeeper 放行、导入订阅到开 TUN 让终端和 AI 工具也走代理，每一步都写清楚。Windows 用户看 [Windows 翻墙教程](/windows-internet-guide/)，iPhone 用户看 [iPhone 科学上网教程](/iphone-open-internet/)，安卓看 [安卓翻墙教程](/android-internet-guide/)——四篇流程一致，只是客户端不同。已经会翻墙、只是某个 App 连不上的，直接看 [Clash 排障指南](/clash-troubleshooting/) 更对症。

<!-- more -->

Figma 转圈、GitHub 龟速、Claude Code 装上却连不上 API——这是 2026 年 Mac 用户最常踩的三个坑。Mac 比 Windows 多三层麻烦：客户端不止一个要选、芯片架构装错会白屏、终端默认不走系统代理让 git 和 brew 抓瞎。这篇就把这三层一层层拆开，配完不只是能打开 Google，是让 Claude Code、Cursor、Figma 这些生产力工具都能正常跑。

## 30 秒速答

- **Mac 翻墙需要什么**：两样——客户端（Clash Verge Rev，免费）+ 机场订阅（付费，提供节点）
- **和 Windows 有什么不一样**：客户端要选（Verge Rev / ClashX / sing-box）、芯片要分（Apple Silicon / Intel）、终端要单独配代理
- **要花多少钱**：一枝红杏入门档 7.44 元/月，100G 流量 + 5 台设备同时在线，日常 + AI 工具够用；为什么选它、怎么避坑看 [翻墙 VPN 选型总览](/best-vpn-guide/)
- **多久能搞定**：顺利半小时，第一次做留一小时，终端代理那节多花十分钟
- **装好之后 AI 工具能用吗**：浏览器没问题；Claude Code / Cursor 这类要开 TUN 模式，第七节专门讲

## 一、Mac 和 Windows 翻墙，差在哪

很多人照着 Windows 教程在 Mac 上操作，结果卡在三件事上：

1. **客户端不止一个**。Windows 基本只有 Clash Verge 一个选择；Mac 上有 ClashX（原生轻量）、Clash Verge Rev（功能全）、sing-box（新协议）三派，选错了要么功能不够要么界面别扭
2. **芯片架构要分**。2020 年后卖的 Mac 基本都是 Apple Silicon（M1/M2/M3/M4），和 Intel 芯片用的安装包不一样——装错版本会白屏、闪退或节点加载不出来，这是 Mac 独有的坑
3. **终端默认不走代理**。Mac 用户里开发者比例高，git、npm、brew、Claude Code、Cursor 都在终端跑，而系统代理只接管浏览器——这是 Windows 教程完全没覆盖、但 Mac 用户最痛的一点

这三点决定了 Mac 篇不能照抄 Windows 篇。下面按这个差异来写。

## 二、选客户端：Clash Verge Rev / ClashX / sing-box 怎么选

主推 **Clash Verge Rev**，原因有三：跨平台（Windows / macOS / Linux 同一套界面，换设备不用重学）、社区最活跃（Mihomo 内核第一时间跟进新协议）、功能最全（TUN、规则分流、脚本扩展都有）。

另外两个适合谁，一张表说清：

| 客户端 | 内核 | 适合谁 | 短板 |
|--------|------|--------|------|
| **Clash Verge Rev**（主推） | Mihomo | 新手、要 TUN 和规则分流的、Windows/Mac 双持的 | 界面比 ClashX 略重 |
| ClashX | Clash Premium（停更） | 只要基础代理、不爱折腾的、老 Mac 用户 | 内核停更、新协议支持慢、无 TUN |
| sing-box | sing-box | 想试 Hysteria2/TUIC 新协议的、自建节点的 | 配置门槛高、界面偏极客 |

**新手直接上 Clash Verge Rev**。下面所有步骤都以它为准。已经装了 ClashX 的不用急着换，能用就先用着，等需要 TUN 或新协议再迁移。

> 关于 Clash 和 Mihomo 的关系：原版 Clash 2023 年停更后，社区分支 Mihomo（原 Clash Meta）是事实继任者，现在主流客户端底层都是 Mihomo 内核——知道这层关系就行，不影响使用。

## 三、第一步：确认芯片型号 + 拿订阅

### 3.1 确认你的 Mac 是哪种芯片

左上角苹果菜单 → 关于本机，看「芯片」那行：

- 显示 **Apple M1 / M2 / M3 / M4** → Apple Silicon，下载时选 **ARM64 / Apple Silicon** 版
- 显示 **Intel Core i5 / i7 / i9** 等 → Intel，下载时选 **x64 / Intel** 版

2020 年底后买的 Mac（MacBook Air/Pro、Mac mini、iMac、Mac Studio）基本都是 Apple Silicon，Intel 版是 2020 年前的老机器。这步别跳过——装错架构是最常见的白屏原因。

![关于本机：查看芯片型号，M 系列选 ARM64 版](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/mac-01-chip.webp)

### 3.2 买机场订阅

机场我直接推荐自己在用的 [**一枝红杏**](https://order.yizhihongxing.org/aff.php?aff=4818)——香港銘佑科技运营，七八年老牌机场，我自己用了这么多年没断过流。协议是 Trojan，流量伪装成普通 HTTPS 数据，不容易被识别封锁。

进 [一枝红杏官网](https://order.yizhihongxing.org/aff.php?aff=4818) 用邮箱注册，选档位就三档：

| 档位 | 价格 | 流量 | 设备 | 适合 |
|------|------|------|------|------|
| 1年 | 8.25元/月（99 元/年） | 100G/月 | 5 台同时在线 | 日常浏览 + AI 工具 |
| 2年 | 7.83元/月（188 元/2年） | 100G/月 | 5 台同时在线 | 跨境电商 / 流媒体 4K |
| 3年 | 7.44元/月（268 元/3年） | 100G/月 | 5 台同时在线 | **性价比最高，多数人选这档** |

![一枝红杏套餐购买界面](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/image-20261115134245497.png)

100G 纯浏览加 AI 工具一个月用不完。支付宝、微信都能付，不用外币卡。买完点导航栏「产品服务 → 我的服务」看节点信息：

![一枝红杏产品服务详情页](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/image-20261115135346441.png)

### 3.3 复制订阅链接

在产品详情页找到「Clash 订阅」或「Clash Meta 订阅」按钮，点复制链接——这是一长串 URL，**等同于你的账号密码，别分享给别人**：

![获取 Clash 订阅链接](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/image-20260704211719782.png)

> ⚠️ 坑提示：关掉浏览器自动翻译，不然订阅链接被翻译后导入会失败。也别把登录页网址或 iPhone 专用导入链接当成 Clash 订阅——它们长得很像但不是一回事。

## 四、第二步：下载安装 Clash Verge Rev

### 4.1 下载

打开 [Clash Verge Rev 的 GitHub Releases 页面](https://github.com/clash-verge-rev/clash-verge-rev/releases)，找到最新版的 Assets，按你的芯片选：

- Apple Silicon（M 系列）→ 选文件名带 `aarch64.dmg` 或 `arm64.dmg` 的
- Intel → 选文件名带 `x64.dmg` 的

> 防坑：GitHub 在国内偶尔打不开。如果下载页加载不出来，先用手机或别的能翻墙的设备下载好 dmg 再传到这台 Mac；或者用国内镜像（搜索「Clash Verge Rev 镜像下载」），但认准 GitHub 官方仓库，别下到来路不明的二次打包版本。

![Clash Verge Rev 的 GitHub Releases 下载页：按芯片选对应 dmg](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/mac-02-verge-download.webp)

### 4.2 安装

双击下载的 `.dmg` 文件，把 Clash Verge 图标拖进 Applications 文件夹——和装其他 Mac 软件一模一样。

## 五、第三步：Gatekeeper 放行 + 导入订阅

### 5.1 第一次打开：过 Gatekeeper

第一次从启动台或 Applications 里打开 Clash Verge Rev，大概率会看到这个弹窗：

> 无法打开"Clash Verge"，因为来自身份不明的开发者。

这是 macOS 的 Gatekeeper 安全机制——Clash Verge Rev 没有苹果开发者签名（签名要每年交 99 美元，开源项目一般不签）。解决方法：

1. 点弹窗的「完成」或直接关掉
2. 打开 **系统设置 → 隐私与安全性**
3. 向下滚动，找到「已阻止打开"Clash Verge"」的提示
4. 点 **「仍要打开」** 按钮
5. 回去再打开应用，这次会弹一个确认框，点「打开」就行

之后这个应用不会再被拦。这个流程对任何未签名的 Mac 软件都通用，记住一次受益终身。

> 安全提示：Clash Verge Rev 在 2025 年初出过一个本地提权漏洞（macOS 可提权至 root），已在 v2.3.0 修复。下载时认准 GitHub 官方仓库最新版，别用旧版本或来路不明的二次打包版。另外它默认在 `127.0.0.1:9097` 开放 Web 控制服务，别把这个端口暴露到公网。

### 5.2 导入订阅链接

打开 Clash Verge Rev，左侧切到「订阅」页，顶部有个输入框：

![Clash Verge Rev 主界面](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/mac-03-home.webp)

1. 把第 3.3 步复制的订阅链接粘进去
2. 点「导入」
3. 等几秒，下面会出现一张订阅卡片，显示节点数量和到期时间
4. 点这张卡片选中它，让它成为当前使用的配置

![订阅页：粘贴订阅链接并导入](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/mac-04-subscribe.webp)

![在 Clash Verge 中导入订阅链接](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/7pVMFQKiDWX54Ho.gif)

导入失败的话，先检查链接是不是复制完整了（别漏了开头或结尾的字符），再点订阅页的「更新」按钮拉最新配置；还不行就是订阅本身的问题，找机场客服。

## 六、第四步：开代理、选节点、TUN 授权

### 6.1 开系统代理

左侧切到「代理」页，顶部确认模式选 **规则（Rule）**——这是日常推荐模式，国内站点直连、国外站点走代理，最省流量。

然后回首页或进设置，找到「系统代理」开关，打开它：

![Mac 上打开系统代理开关](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/mac-05-proxy-on.webp)

这时候打开浏览器访问 Google，能打开就说明基础代理通了。

### 6.2 选节点

在代理页的节点列表里选一个——优先选延迟低的，新手建议从 **香港、新加坡、日本** 三个地区试起，物理距离近延迟低：

![选择延迟较低的节点](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/yzhx-trojan-node.webp)

> 选节点看延迟数字（单位 ms），越低越好。但别只看延迟——晚高峰（20-23 点）国际线路普遍拥堵，这时候延迟低的不一定最快，多试几个对比实际加载速度。

### 6.3 开 TUN 模式（虚拟网卡模式，可选，但 Mac 用户建议开）

系统代理只接管走系统网络栈的流量。Mac 上的终端、Docker、部分原生 App 不走系统代理——这意味着 git、brew、Claude Code 这些工具即使开了系统代理也连不上。

**TUN 模式**解决这个问题：它创建一个虚拟网卡，接管这台 Mac 的全部网络流量，包括终端。第一次开启会弹密码框——因为创建虚拟网卡需要管理员权限，输一次你的 Mac 登录密码就行，之后切换不需要再输。

在设置里找到「TUN 模式」开关，打开，输密码授权。开完之后，终端里的 git、npm、brew、Claude Code 都会自动走代理，不用再单独配。

> TUN 模式偶尔会和别的 VPN 软件（比如公司 VPN）冲突，表现为开了 TUN 后公司内网打不开。遇到的话关掉 TUN，改用第七节的手动终端代理方案。

## 七、Mac 特有：让终端和 AI 工具也走代理

这节是 Mac 篇和 Windows 篇最大的区别。Mac 用户里开发者比例高，终端是日常工具，但终端默认不走系统代理——这是无数人「装好了 Clash 却还是连不上 GitHub」的根源。

### 7.1 方案一：开 TUN（推荐）

第六节已经讲了。开 TUN 后终端自动走代理，git、npm、brew、Claude Code、Cursor 全部接管，不用再做任何配置。**这是最省心的方案，优先用这个。**

### 7.2 方案二：手动设环境变量（TUN 不可用时）

如果你不能开 TUN（比如和公司 VPN 冲突），可以手动给终端设代理环境变量。先看 Clash Verge 设置里的「混合端口」是多少，默认通常是 `7897`（旧版可能是 7890）。

在终端执行（临时生效，关掉终端就失效）：

```bash
export https_proxy=http://127.0.0.1:7897
export http_proxy=http://127.0.0.1:7897
export all_proxy=socks5://127.0.0.1:7897
```

验证是否生效：

```bash
curl -I https://www.google.com
```

返回 `HTTP/2 200` 就通了。想每次开终端自动设，把上面三行加到 `~/.zshrc`（macOS 默认 shell 是 zsh）末尾，然后 `source ~/.zshrc` 生效。

> 这个方案只对当前终端会话生效，每个新开的终端窗口都要重新设（除非写进 .zshrc）。Docker 容器内的网络不走宿主机代理，要单独配。所以能用 TUN 就别用这个。

### 7.3 AI 编程工具怎么落地

配好代理后，这些工具就能正常用了：

- **Claude Code**：原生为 Linux / macOS 设计，Mac 是它的主战场。装法看 [Claude Code 安装教程](/claude-code-install-guide/)，配 cc-switch 接国产模型还能免费写
- **Cursor / Trae**：基于 VS Code，走系统代理就能用，开 TUN 更稳
- **Codex CLI**：OpenAI 的命令行工具，走终端代理，配法看 [Codex 安装教程](/codex-install-guide/)

## 八、装完常见的坑

**装上打开白屏 / 闪退**：九成是芯片版本下错了。回关于本机确认芯片，重新下对应架构的 dmg。

**「来自身份不明的开发者」反复弹**：第一次点「仍要打开」之后还会弹一次确认框，点「打开」才彻底放行。如果还是反复弹，系统设置 → 隐私与安全性里检查权限有没有被撤销。

**开了系统代理但 Google 还是打不开**：按顺序排查——①系统代理开关真的开了吗 ②节点选了吗 ③换节点试试 ④更新订阅后重连。详细排障看 [Clash 排障指南](/clash-troubleshooting/)，DNS 缓存、端口冲突、TUN 权限都有覆盖。

**TUN 开了但终端还是不走代理**：检查 TUN 开关是不是真的在「开」状态（有时候点了但没生效）；确认 Clash Verge 设置里的混合端口没被别的应用占用；macOS 15+ 的网络扩展权限要在系统设置里单独授予。

**菜单栏没有 Clash 图标**：Verge 设置里有个「菜单栏图标」开关，打开就有了。Mac 上代理状态看菜单栏图标最方便——点开能快速切节点、开关代理，不用每次开主窗口。

## 常见问题

**Mac 用什么翻墙软件好？**
主推 Clash Verge Rev：开源免费、跨平台、社区活跃、支持 TUN 和订阅一键导入。ClashX 更轻量适合只要基础代理的，sing-box 适合想试新协议或自建节点的。新手直接上 Verge Rev，和 Windows 端流程一致，换设备不用重学。

**Apple Silicon 和 Intel 怎么区分？装错版本会怎样？**
左上角苹果菜单 → 关于本机，看「芯片」那行：M1/M2/M3/M4 是 Apple Silicon，选 ARM64 版；显示 Intel Core 就是 x64 版。装错版本可能装上但跑不正常，常见症状是白屏、闪退或节点加载不出来。

**提示「无法打开，因为来自身份不明的开发者」怎么办？**
这是 macOS 的 Gatekeeper 安全机制，Clash Verge Rev 没有苹果开发者签名。解决：系统设置 → 隐私与安全性，向下滚动找到被拦的应用，点「仍要打开」即可。之后不会再拦。

**终端不走代理，git 和 brew 很慢怎么办？**
系统代理只接管走系统网络栈的流量，终端默认不走。两个办法：开 TUN 模式全局接管（推荐，一劳永逸）；或手动 export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897（端口号看 Verge 设置里的混合端口）。

**TUN 模式要输入密码，正常吗？**
正常。TUN 模式要创建虚拟网卡接管全部网络流量，这需要管理员权限，所以第一次开启会弹密码框。输一次就行，之后切换不需要再输。如果反复弹，检查系统设置里是否撤销了它的权限。

**Mac 翻墙会影响 iPhone 吗？**
不会。Mac 上的代理只接管这台 Mac 的流量。但同一份机场订阅可以多设备共用——一枝红杏支持 5 台同时在线，iPhone 上装 Spectre 导入同一条订阅链接即可，流量池共享。

**装上了但打不开 Google 怎么办？**
按顺序排查：先确认系统代理开关已打开（Verge 首页或设置里）；再换个节点优先香港/新加坡/日本；然后更新订阅后重连；都不行去机场官网看公告，节点大面积失效一般是线路在维护。详细排障看 Clash 排障指南。

## 行动清单

1. **关于本机** → 确认芯片型号（Apple Silicon / Intel）
2. **一枝红杏** → 注册买订阅，复制 Clash 订阅链接
3. **GitHub 下载** → 按芯片选 Verge Rev 的 dmg
4. **拖进 Applications** → 第一次打开过 Gatekeeper
5. **导入订阅** → 粘贴链接，选中订阅卡片
6. **开系统代理 + 选节点** → 浏览器能打开 Google 就算通
7. **开 TUN** → 让终端、Claude Code、git 也走代理
8. **验证** → 终端 `curl -I https://www.google.com` 返回 200

做完这八步，你的 Mac 不只是能打开 Google——是让 Figma、GitHub、Claude Code、Cursor 这些生产力工具都能正常跑。这才是 Mac 用户翻墙的真实目的。
