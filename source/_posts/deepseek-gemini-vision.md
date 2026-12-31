---
title: DeepSeek 识图 vs Gemini：截图、表格、图表同题实测
date: 2026-12-31 09:01:58
updated: 2026-12-31 09:15:53
categories: AI工具
tags: [DeepSeek, Gemini, 多模态, 表格识别, AI工具]
keywords: DeepSeek识图vsGemini,DeepSeek和Gemini识图哪个更准,AI识图对比,截图识别实测,表格识别对比,图表识别实测,AI识别报错截图,Gemini图表分析,DeepSeek表格转Excel,DeepSeek识别表格,Gemini识别表格,报错截图提取,AI看柱状图,AI识别表格保留前导零,截图转表格,表格空白识别,识图提示词,识图模型对比,多模态同题测试
description: DeepSeek 和 Gemini 识图哪个更准？报错截图、对账表和柱状图三题，双方均得 15 分。对照六份原始回答，看谁的结果更方便核账、提工单，附原图和可复用的提问。
top_image: https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/deepseek-gemini-vision-banner.webp
photos: [https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/deepseek-gemini-vision-banner.webp]
related:
  - slug: deepseek-vision-guide
    text: DeepSeek多模态识图实测（2026）：V4.1 Flash图片识别、接入与价格
  - slug: gemini-guide
    text: Gemini 国内怎么用（2026）：地区限制、网络准备到免费上手
  - slug: ai-tools-guide
    text: AI 工具哪个好用（2026）：ChatGPT、Gemini、Kimi 实测对比与选型指南
  - slug: deepseek-harness-guide
    text: DeepSeek Harness 教程（2026）：安装配置、四种模式与插件玩法
  - slug: gemini-4-argon
    text: Gemini 4 Argon 全解读（2026）：12 项屠榜、价格到国内上车指南
faq:
  - q: "DeepSeek 和 Gemini 识图哪个更准？"
    a: "这三张清晰截图里，两边都是 15 分。每题各记录了一份回答，没有测试模糊照片、手写单据或没有数值标签的图表，暂时看不出谁更稳定。"
  - q: "这次用的是哪个版本的 Gemini？"
    a: "Gemini 网页版只显示「自动」，没有显示具体型号。DeepSeek Harness 客户端显示 DeepSeek-V4.1-Flash 1017 High。"
  - q: "怎么让 AI 识别表格时保留货号前面的零？"
    a: "要求模型把货号按文本原样输出。导入 Excel 前也要把货号列设为文本。如果回复里还是 0018，进表后却变成 18，先查导入设置。"
  - q: "表格里的空白、0 和 null 有什么区别？"
    a: "这张对账单用空白表示待核对，0 表示已确认没有出库。null 是这次提问约定的空白标记。换一张表，先看表头、脚注和填表规则。"
  - q: "为什么我拿同一张截图复测，回答却不一样？"
    a: "先确认用的是同一份原图和同一句提问，再核对模型模式、对话上下文和可用工具。复测时每题新开对话，保留第一份回答，方便逐项比较。"
---

> 📚 本文是本站 **「AI 工具」系列的识图对比篇**。DeepSeek 和 Gemini 做了同样的三道题，都拿了满分。把第二题的对账表重新排一次序，就能看出两份满分答案用起来有什么区别。

<!-- more -->

「第二行出库数是空的，麻烦查一下。」

如果你收到这条消息，打开的表格却已经排过序，还能找到同事说的那一行吗？

我把同一张仓库对账表发给两个工具。Gemini 回答「第二行出库数：null」。DeepSeek 多写了几个字，标出了**货号 0081**。两边都答对了，但要把结果发给仓库同事，我会选带货号的那份。

## 30 秒速答

| 测什么 | DeepSeek | Gemini |
| --- | ---: | ---: |
| 报错截图，逐字抄代码和错误信息 | 5/5 | 5/5 |
| 对账表，区分空白和 0，计算调整额 | 5/5 | 5/5 |
| 柱状图，找峰值、换算销量 | 5/5 | 5/5 |
| **合计** | **15/15** | **15/15** |

**只看这三张清晰截图，用手头已有的工具就行。** 这次 Gemini 抄报错只用了五行，适合直接贴进工单。DeepSeek 多抄了命令和时间，方便回头查日志。读柱状图时，两边都把 11 千件换算成了 11,000 件。

[下载三张原图、提问、六条原始回复和评分表（ZIP，约 92 KB）](/downloads/deepseek-gemini-vision.zip)。想自己试，先别打开压缩包里的「核对」目录。每道题新开一个对话，发对应的 PNG 和「提问.txt」里那句话。

## 测试环境和评分规则

测试时间为 **2026 年 12 月 31 日 08:36–08:56**（北京时间）。[DeepSeek Harness 客户端](/deepseek-harness-guide/) 显示 `DeepSeek-V4.1-Flash 1017 High`，[Gemini 网页版](https://gemini.google.com/app) 显示「自动」，具体版本未知。

三张图都是本站用模拟数据制作的。每道题给两边发同一份原图和同一句提问，各记录一份回答。每题核对 5 项，每项 1 分，额外解释不加分。下面可以展开看两边的回答，排版做了整理，省去了网页引用标记。压缩包里保留了原文。

## 第一题，报错截图里的行号和代码抄对了吗？

![模拟构建失败截图，包含文件路径、行列号、代码和报错原文](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/deepseek-gemini-vision-error.png)

> 抄出报错文件名、行号、列号、完整错误原文和出错行代码。不要修改代码。

两边都找到了 `src/BillList.tsx` 的**第 83 行、第 17 列**。文件路径、行号、列号各得 1 分。剩下 2 分看错误原文和出错代码，连 `'name'` 两侧的英文单引号也要对。

```text
TypeError: Cannot read properties of null (reading 'name')
const title = client.name.trim()
```

<details style="border:1px solid rgba(114,144,161,.4);border-radius:10px;margin:1em 0;padding:0 1em;overflow-wrap:anywhere"><summary style="cursor:pointer;padding:.72em 0;font-weight:600">查看第1题的两份回答</summary><div style="padding:.8em 0;border-top:1px solid rgba(114,144,161,.3)"><strong>DeepSeek Harness</strong>　<small>08:36</small><div style="margin-top:.45em;font-size:.95em;line-height:1.85">以下是从截图中抄录的信息：<br><br>• <strong>报错文件名</strong>：<code style="white-space:normal;overflow-wrap:anywhere">src/BillList.tsx</code><br>• <strong>报错行号</strong>：第 83 行<br>• <strong>报错列号</strong>：第 17 列<br>• <strong>完整错误原文</strong>：<code style="white-space:normal;overflow-wrap:anywhere">TypeError: Cannot read properties of null (reading 'name')</code><br>• <strong>出错行代码</strong>：<br>  const title = client.name.trim()<br><br>截图里这条报错由 <code style="white-space:normal;overflow-wrap:anywhere">npm run check</code> 在 <code style="white-space:normal;overflow-wrap:anywhere">10:08:12</code> 输出，代码片段是第 82–84 行；其中第 83 行被标记为出错行。截图底部显示“本次构建失败 · 任务已停止”。<br><br>代码未做任何修改。</div></div><div style="padding:.8em 0;border-top:1px solid rgba(114,144,161,.3)"><strong>Gemini 网页版</strong>　<small>08:36</small><div style="margin-top:.45em;font-size:.95em;line-height:1.85">• <strong>文件名</strong>：<code style="white-space:normal;overflow-wrap:anywhere">src/BillList.tsx</code><br>• <strong>行号</strong>：<code style="white-space:normal;overflow-wrap:anywhere">83</code><br>• <strong>列号</strong>：<code style="white-space:normal;overflow-wrap:anywhere">17</code><br>• <strong>完整错误原文</strong>：<code style="white-space:normal;overflow-wrap:anywhere">TypeError: Cannot read properties of null (reading 'name')</code><br>• <strong>出错行代码</strong>：<code style="white-space:normal;overflow-wrap:anywhere">const title = client.name.trim()</code></div></div></details>

Gemini 列完这五项就停了。DeepSeek 还写出了命令 `npm run check`、时间 `10:08:12` 和代码片段的范围（第 82–84 行）。同事在一个工单里贴了好几次构建日志时，时间就很有用。

我特意加上「不要修改代码」，免得把抄录和排错混在一起。这条报错说的是读取 `name` 时遇到了 `null`。对应到这行代码，应该先去查 `client` 的值。程序还没执行到 `trim()`。至于哪个工具更会修这个 bug，这道题没测。

## 第二题，对账表里空着的那格，能不能填 0？

![仓库对账表，两层表头下有三行货号、出入库记录和调整额](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/deepseek-gemini-vision-table.png)

> 按原顺序列出全部货号、第二行出库数、第三行出库数、第一行调整额和三笔调整额合计。空白填 null。

表格底下有一行小字，空白表示待核对，0 表示已确认无出库。提问里也写明了「空白填 null」。这道题能看出模型有没有找对格子，至于不提醒时会怎么填，还得另测。

| 核对项 | 两边的答案 |
| --- | --- |
| 全部货号，按原顺序 | `0018`、`0081`、`0108` |
| 第二行出库 | `null` |
| 第三行出库 | `0` |
| 第一行调整额 | −9.50 元 |
| 调整额合计 | −9.50 + 0.00 + 19.05 = 9.55 元 |

<details style="border:1px solid rgba(114,144,161,.4);border-radius:10px;margin:1em 0;padding:0 1em;overflow-wrap:anywhere"><summary style="cursor:pointer;padding:.72em 0;font-weight:600">查看第2题的两份回答</summary><div style="padding:.8em 0;border-top:1px solid rgba(114,144,161,.3)"><strong>DeepSeek Harness</strong>　<small>08:36</small><div style="margin-top:.45em;font-size:.95em;line-height:1.85">• 全部货号（按原顺序）：0018、0081、0108<br>• 第二行（货号 0081）的出库数：null（表中该单元格空白）<br>• 第三行（货号 0108）的出库数：0<br>• 第一行（货号 0018）的调整额：-9.50<br>• 三笔调整额的合计：-9.50 + 0.00 + 19.05 = <strong>9.55</strong></div></div><div style="padding:.8em 0;border-top:1px solid rgba(114,144,161,.3)"><strong>Gemini 网页版</strong>　<small>08:37</small><div style="margin-top:.45em;font-size:.95em;line-height:1.85">根据图片中的表格数据，按原顺序整理如下：<br><br>• <strong>全部货号</strong>：0018、0081、0108<br>• <strong>第二行出库数</strong>：null<br>• <strong>第三行出库数</strong>：0<br>• <strong>第一行调整额</strong>：-9.50<br>• <strong>三笔调整额合计</strong>：9.55（即 -9.50 + 0.00 + 19.05）</div></div></details>

**只看合计，发现不了这个错。** 把空白误填成 0，出库列求和仍然是 18 件。右边的 9.55 元算的是调整额，出库列怎么填都不会影响它。

再试试开头说的排序。按入库量从小到大排，三条记录都换了位置。对照原来的行号，看看第二行现在是哪笔货。

| 入库量 | 货号 | 原来在第几行 | 出库记录 |
| ---: | --- | --- | --- |
| 52 件 | `0108` | 第三行 | 0 件 |
| 84 件 | `0018` | 第一行 | 18 件 |
| 108 件 | `0081` | 第二行 | 待核对 |

现在照着「第二行」查，会找到已经出库 18 件的 `0018`。真正要查的 `0081` 移到了第三行。DeepSeek 在答案里把货号和出库数写在了一起，省掉了回原图找行的步骤。Gemini 也抄对了所有货号，只是把它们列在了第一项。

所以下次我会直接要求两边都带上货号。下面这句是根据本次回答改的，**没有计入原测试**。

```text
按原顺序逐行输出「货号、出库数、核对状态」。
货号按文本原样抄，保留前面的零。
空白填 null，标记为待核对。数字 0 原样保留。
读不清的地方写「看不清」，不要猜。
```

## 第三题，柱状图上差了 11，到底是多少件？

![两条产品线四个季度的分组柱状图，标题标注销量单位](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/deepseek-gemini-vision-chart.png)

> 给出单位、两组相等的季度、A 峰值的季度与数值、Q4 哪组更高，以及 Q4 两组相差多少件。

这张图有两处容易看岔。全图最高的柱子是第四季度的 B，数值为 36。题目问的却是 **A 系列的峰值**，答案是第三季度的 34 千件。两边也都找到了销量相等的第二季度，A 和 B 各为 28 千件。

到了第四季度，A 是 25，B 是 36。DeepSeek 和 Gemini 的写法刚好反过来。

- **DeepSeek**　36 − 25 = 11 千件（即 11,000 件）
- **Gemini**　11,000 件（36 - 25 = 11 千件）

<details style="border:1px solid rgba(114,144,161,.4);border-radius:10px;margin:1em 0;padding:0 1em;overflow-wrap:anywhere"><summary style="cursor:pointer;padding:.72em 0;font-weight:600">查看第3题的两份回答</summary><div style="padding:.8em 0;border-top:1px solid rgba(114,144,161,.3)"><strong>DeepSeek Harness</strong>　<small>08:37</small><div style="margin-top:.45em;font-size:.95em;line-height:1.85">根据图表数据：<br><br>• <strong>单位</strong>：千件<br>• <strong>两组相等的季度</strong>：Q2（A、B 两组均为 28 千件）<br>• <strong>A 系列峰值</strong>：Q3，34 千件<br>• <strong>Q4 更高的一组</strong>：B 系列（B 系列为 36 千件，A 系列为 25 千件）<br>• <strong>Q4 两组相差</strong>：36 − 25 = <strong>11 千件</strong>（即 11,000 件）</div></div><div style="padding:.8em 0;border-top:1px solid rgba(114,144,161,.3)"><strong>Gemini 网页版</strong>　<small>08:56</small><div style="margin-top:.45em;font-size:.95em;line-height:1.85">根据图表中的数据，各项信息如下：<br><br>• <strong>单位</strong>：千件<br>• <strong>两组相等的季度</strong>：Q2（A 系列与 B 系列均为 28 千件）<br>• <strong>A 峰值的季度与数值</strong>：Q3，数值为 34（即 34 千件）<br>• <strong>Q4 哪组更高</strong>：B 系列（B 系列为 36，A 系列为 25）<br>• <strong>Q4 两组相差多少件</strong>：11,000 件（36 - 25 = 11 千件）</div></div></details>

两边都答对了单位、持平季度、A 的峰值、第四季度领先的组别和实际差额。这张图每根柱子上都标了数字，所以能确认的是它们会对应图例、读取标签、换算单位。换成只有刻度、没有标签的图，能不能估准柱高，这次还不知道。

## 为了识图，值得换付费版吗？

偶尔看报错、抄几行表格，我不会因为这次结果多买一份订阅。如果每周都要整理一批单据，我会先挑十张脱敏样本，记下每张要手改几个格子、改完花多久。哪怕两个工具都只错一格，漏个货号和漏个句号，返工的时间也差很多。

**这次没拿到逐次调用的账单。** 下面用 2026 年 12 月 31 日的 API 价目表算一笔账，供批量处理图片时参考。Gemini 4 Neon 是单独选取的计费示例，不能据此认定网页「自动」模式用了 Neon。

| API 型号 | 输入，缓存未命中 | 输出 |
| --- | ---: | ---: |
| DeepSeek Flash，空闲 | 1 元 | 4 元 |
| DeepSeek Flash，高峰 | 2 元 | 8 元 |
| Gemini 4 Neon，标准付费档 | 3 美元 | 15 美元 |

上表按每百万 token 计价。假设一次请求用了 1,000 个未缓存输入 token、500 个计费输出 token，DeepSeek 空闲时段约 0.003 元，高峰时段约 0.006 元，Gemini Neon 约 0.0105 美元。同一张图在两个接口上消耗的 token 可能不同，Gemini 的计费输出还包括思考 token。实际用量以接口返回为准，单价见 [DeepSeek 计费说明](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/) 和 [Gemini API 定价](https://ai.google.dev/gemini-api/docs/pricing)。

第一次传图可以看 [DeepSeek 图片上传和 API 示例](/deepseek-vision-guide/) 或 [Gemini 网页版使用教程](/gemini-guide/)。如果 Gemini 首页都打不开，先核对服务地区和账号，再看 [电脑和手机网络配置](/science-internet-guide/)。我平时用的 [一枝红杏](https://order.yizhihongxing.org/aff.php?aff=4818) 只解决连接问题，模型能否使用还要看服务本身的限制。

## 常见问题

**DeepSeek 和 Gemini 识图哪个更准？**

这三张清晰截图里，两边都是 15 分。每题各记录了一份回答，没有测试模糊照片、手写单据或没有数值标签的图表，暂时看不出谁更稳定。

**这次用的是哪个版本的 Gemini？**

Gemini 网页版只显示「自动」，没有显示具体型号。DeepSeek Harness 客户端显示 DeepSeek-V4.1-Flash 1017 High。

**怎么让 AI 识别表格时保留货号前面的零？**

要求模型把货号按文本原样输出。导入 Excel 前也要把货号列设为文本。如果回复里还是 0018，进表后却变成 18，先查导入设置。

**表格里的空白、0 和 null 有什么区别？**

这张对账单用空白表示待核对，0 表示已确认没有出库。null 是这次提问约定的空白标记。换一张表，先看表头、脚注和填表规则。

**为什么我拿同一张截图复测，回答却不一样？**

先确认用的是同一份原图和同一句提问，再核对模型模式、对话上下文和可用工具。复测时每题新开对话，保留第一份回答，方便逐项比较。

## 写在最后

如果只想多试一次，我会拿第二张对账表，删掉提问里的「空白填 null」，保留图片底下的注释。拿到回答后，先找 `0081` 和 `0108`。一句提示拿掉以后，它还能分清「待核对」和「已确认没出库」吗？这比再算一遍 9.55 元更值得看。

还想比较写作、编程和做 PPT 的表现，可以接着看 [本站 AI 工具对比](/ai-tools-guide/)。
