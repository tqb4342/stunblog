---
title: DeepSeek多模态识图实测（2026）：V4.1 Flash图片识别、接入与价格
date: 2026-11-09 10:00:00
updated: 2026-12-31 09:01:58
categories: AI工具
tags: [DeepSeek, 多模态, AI工具, 图像识别]
keywords: deepseek多模态,deepseek看图,deepseek v4.1,deepseek v4.1 flash,deepseek-flash,deepseek vision,deepseek接入教程,deepseek价格,deepseek识图,deepseek图像识别,deepseek api,deepseek-v4-flash-vision-exp,大模型多模态,多模态模型,ai识图,发票识别,报错截图识别,deepseek怎么接入,deepseek能看图吗
description: DeepSeek 多模态能看图吗？看网页复刻、报错定位和发票识别三组实测，附 V4.1 Flash 图片上传示例、识图失败排查和单次 API 费用估算。
photos: [https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/deepseek-vision-banner.webp]
related:
  - slug: deepseek-gemini-vision
    text: DeepSeek 识图 vs Gemini：截图、表格、图表同题实测
  - slug: deepseek-harness-guide
    text: DeepSeek Harness 教程（2026）：安装配置、四种模式与插件玩法
  - slug: gemini-guide
    text: Gemini 国内怎么用（2026）：地区限制、网络准备到免费上手
  - slug: kimi-k31-pro-guide
    text: Kimi K3.1 Pro 实测（2026）：草图变 3D 网页、全球第四，免费就能用
  - slug: ai-tools-network-guide
    text: AI 编程工具连不上？Trae / Cursor / Codex 网络配置一篇搞定（2026）
faq:
  - q: "DeepSeek 多模态识图用哪个模型？"
    a: "官方 API 使用 deepseek-flash。旧实验模型已下线，旧名称的请求也由当前 Flash 处理。"
  - q: "只把图片路径发给 DeepSeek 就能识别吗？"
    a: "本地路径只在你的电脑上有效。请用附件上传，或通过接口发送图片数据、可访问的图片链接或文件 ID。"
  - q: "DeepSeek 识图支持哪些图片格式？"
    a: "官方接口支持 JPEG、PNG、GIF 和 WebP。报错截图优先用清晰的 PNG，长图可以分段上传。"
  - q: "DeepSeek 识图按张收费吗？"
    a: "Flash 的图像理解按输入和输出 token 计费。图片计入输入，输出越长，费用也会增加。"
  - q: "怎么减少 DeepSeek 识别表格时串列？"
    a: "每次裁图都保留表头、行名和单位，要求模型保留空单元格。金额、日期和编号要逐项和原图核对。"
---

> 🔍 本文是本站 **「AI 工具」系列的 DeepSeek 识图篇**。下文保留了网页、报错和发票三组实测截图。接 API 的读者可以直接看[图片请求示例](#怎么接入)。

<!-- more -->

DeepSeek 能直接看图。拿报错截图来说，先问「文件名、行号和错误原文分别是什么」，核对无误后再让它改代码。如果第一步就把 682 看成了 632，后面的修复建议再详细也没用。

## 30 秒速答

- **能看什么**　截图里的文字、网页布局和图表都能问。要提取表格，记得说明空白格怎么处理。
- **选哪个模型**　官方 API 用 `deepseek-flash`。截至 2026 年 12 月 30 日，对应 V4.1 Flash 1214。当前 `deepseek-v4-pro` 不支持图片输入。
- **图片怎么传**　支持 JPEG、PNG、GIF 和 WebP。把图作为消息的一部分发送，单独粘贴本地文件路径没用。
- **怎么计费**　图片按 token 计入输入。第一次发送新截图，先按缓存未命中估算，再加上输出费用。
- **需要核对什么**　发票号码、金额小数点、报错行号都要对照原图。上传前把密钥、个人信息和客户资料遮住。

## deepseek-v4-flash-vision-exp 是什么

这是早期实验模型名。旧代码里用这个名字仍能收到回复，但实验模型已经下线，请求会转给当前的 Flash。要复现老项目，除了请求里的模型名，还要保存测试日期和接口返回的模型版本。

![DeepSeek 实验模型时期的历史价格表，当前价格见下文](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/img_10.png)

上图保留作版本对照。本文的三组案例沿用原稿截图，12 月这次更新核对了接口和价格，没有用 1214 版重跑这三组样本。

## 识别一张截图要多少钱？

按 [DeepSeek 官方人民币价目表](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/) 2026 年 12 月 30 日的 Flash 价格，每百万 token 的费用如下。

| 计费项 | 空闲时段 | 高峰时段 |
| --- | ---: | ---: |
| 输入（缓存命中） | 0.02 元 | 0.04 元 |
| 输入（缓存未命中） | 1 元 | 2 元 |
| 输出 | 4 元 | 8 元 |

北京时间周一至周五的 9:00–12:00 和 14:00–18:00 为高峰时段，中国法定节假日除外。

假设一张图连同提问共用 1,000 个输入 token，全部未命中缓存，回答用了 500 个输出 token。空闲时段这次约花 **0.003 元**，高峰时段约 **0.006 元**。这是算例，每张图的尺寸和回答长度都不一样，实际用量看响应中的 `usage`。

## 三个实测：它到底「看」得怎么样

看下面三张结果图时，可以分别核对布局、行号和字段。

**第一个，网页复刻。** 把 GitHub 一个前端页面的截图直接丢给模型，让它照着复刻。结果模型把整个页面的基础信息结构都读懂了，还原度还不错。但放大对比之后，和 Kimi 的 K3 比还是差一些——K3 连头像这种细节都能还原得更好。

![DeepSeek 网页复刻 GitHub Dashboard 效果](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/img_06.png)

上图是复刻后的页面效果，左侧仓库列表、中间 Home Feed、右侧 changelog 的基本结构都还原出来了。细看头像、阴影这些细节还不够精致，但作为一个「只看图就搭页面」的 demo，已经能省掉大量手写布局的时间。

**第二个，报错截图。** 把一段报错代码的截图丢过去，模型直接定位到 `github-dashboard.html` 的 682 行，指出问题出在代码尝试读取 null 的 user 属性，报错类型是 `TypeError: Cannot read properties of null`。定位完原因还不算完，它顺手把空值保护逻辑补上、把代码改了。从看图、定位到修复，一条龙。

![DeepSeek 识别报错截图并定位修复代码](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/img_05.png)

从截图里能看到：它先说「已解决」，再列出出错位置、错误类型、触发点，最后把第 680–687 行的修复代码贴出来。这个流程对前端排查 bug 特别友好——以前得把报错文字复制给 AI，现在直接丢截图就行。

**第三个，发票识别。** 一张发票截图丢进去，模型很快把发票类型、号码、开票日期这些核心字段都抽了出来，还按基础信息、购买方、销售方几个维度自动整理成了结构化表格。对日常报销、财务录入、票据归档这些场景来说，已经相当实用了。

![DeepSeek 识别发票并整理成结构化表格](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/img_01.png)

核对发票时，先检查号码开头的 0 有没有丢，再看「金额」和「价税合计」有没有串列。可以加一句「看不清的字段填 null，不要推算」。这比拿到一张排版整齐、却不知道哪些数字是猜的表格更方便复核。

## 怎么接入

在支持上传图片的对话界面，先点附件按钮选图，等图片缩略图出现，再发送问题。用 API 时，下面这段 Python 会读取当前目录的 `error.png`。先安装 OpenAI Python SDK，并在本机设置环境变量 `DEEPSEEK_API_KEY`。运行示例会把图片发送给 DeepSeek，并按实际用量计费。

```python
import base64
import os
from pathlib import Path
from openai import OpenAI

client = OpenAI(api_key=os.environ["DEEPSEEK_API_KEY"],
                base_url="https://api.deepseek.com")
data = base64.b64encode(Path("error.png").read_bytes()).decode("ascii")
reply = client.chat.completions.create(
    model="deepseek-flash",
    messages=[{"role": "user", "content": [
        {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{data}"}},
        {"type": "text", "text": "逐字抄出错误原文、文件名和行号。看不清就标明。"}
    ]}]
)
print(reply.choices[0].message.content)
print(reply.usage)
```

如果传的是 JPEG，文件名和 `image/jpeg` 类型要一起换。遇到报错，先按 [DeepSeek 图像理解文档](https://api-docs.deepseek.com/zh-cn/guides/vision/) 检查三处。

1. **模型说没看到图**　检查客户端有没有把图片放进 `content` 数组，只有一条文本消息时，模型读不到你电脑上的文件。
2. **请求太大**　Base64 或外部链接方式的单图上限为 32 MiB，请求体上限为 48 MiB。Base64 编码还会增加体积。先裁掉无关区域，或按官方文档用 Files API 上传。
3. **长截图的小字看错**　按区块裁开，表格每一块都带上表头。保留左右两侧的行号和单位，方便对照。

![DeepSeek 早期 API 模型参数示例，当前示例使用 deepseek-flash](https://tqb4342.oss-cn-guangzhou.aliyuncs.com/img/img_08.png)

如果通过 Agent 转发图片，还要确认它支持多模态消息。配置开发工具可以参考 [Codex 安装使用教程](/codex-install-guide/) 和 [DeepSeek Harness 入门](/deepseek-harness-guide/)。

如果只有海外开发工具连不上，先分别测试 API 和工具本身的连接。不清楚该从哪台设备查起，可以看 [各平台网络配置入口](/science-internet-guide/)。电脑端可以参考 [Windows 网络配置](/windows-internet-guide/) 和 [AI 编程工具网络排障](/ai-tools-network-guide/)。我用的是 [一枝红杏](https://order.yizhihongxing.org/aff.php?aff=4818)，单独调用 DeepSeek 官方 API 无需为了这个示例额外买订阅。

## 常见问题

**DeepSeek 多模态识图用哪个模型？**

官方 API 使用 deepseek-flash。旧实验模型已下线，旧名称的请求也由当前 Flash 处理。

**只把图片路径发给 DeepSeek 就能识别吗？**

本地路径只在你的电脑上有效。请用附件上传，或通过接口发送图片数据、可访问的图片链接或文件 ID。

**DeepSeek 识图支持哪些图片格式？**

官方接口支持 JPEG、PNG、GIF 和 WebP。报错截图优先用清晰的 PNG，长图可以分段上传。

**DeepSeek 识图按张收费吗？**

Flash 的图像理解按输入和输出 token 计费。图片计入输入，输出越长，费用也会增加。

**怎么减少 DeepSeek 识别表格时串列？**

每次裁图都保留表头、行名和单位，要求模型保留空单元格。金额、日期和编号要逐项和原图核对。

## 写在最后

我又拿同一组截图给 DeepSeek 和 [Gemini](/gemini-guide/) 各做了一遍。两边都读对了报错行号和货号，核账时的区别在 [DeepSeek 和 Gemini 识图同题实测](/deepseek-gemini-vision/) 里，原图和回答都能下载。想看更多图片任务，可以接着看 [Kimi 草图转网页](/kimi-k31-pro-guide/) 和 [多模型协作制作游戏素材](/multimodel-game-assets/)。更多工具收在 [AI 工具箱](/ai-tools/)。
