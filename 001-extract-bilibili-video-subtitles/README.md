# 001 - 哔哩哔哩视频导出字幕

## 📋 概述

使用 AI Agent 从哔哩哔哩视频中自动提取字幕，并保存为标准 SRT 格式。

## 🛠️ 使用工具

| 工具 | 说明 |
|------|------|
| [Amp CLI](https://ampcode.com) | Anthropic 官方的 Agentic 编码工具，支持终端命令行交互 |
| Claude Opus 4.5 | Anthropic 旗舰级通用 AI 模型，具备强大的推理和编码能力 |

## 🎯 任务描述

> 尝试扒一下这个视频的字幕，放在我的 /downloads 里。
> https://www.bilibili.com/video/BV14eiQBmEbN/

## 📁 输出结果

```
result/
├── lovart_luoyonghao.srt   # 导出的 SRT 字幕文件
└── lovart_luoyonghao.wav   # 提取的音频文件
```

### 字幕样本

```srt
1
00:00:00,000 --> 00:00:10,940
今天的长篇对谈嘉宾是陈敏

2
00:00:10,940 --> 00:00:14,660
他是AI创业这一波浪潮中绝对明星的企业家之一

3
00:00:14,660 --> 00:00:20,080
他在创业前曾用十年的时间几乎集齐了所有中国互联网大厂的工作经历
```

## 💡 实现思路

Agent 的处理流程：

1. **分析任务** - 理解需要从 B 站视频提取字幕
2. **获取视频信息** - 访问 B 站视频页面获取元数据
3. **提取音频** - 从视频中分离音频流
4. **语音转文字** - 使用 ASR 技术将音频转换为文字
5. **生成字幕** - 将转录结果格式化为 SRT 字幕格式
6. **保存文件** - 将结果保存到指定目录

## 📄 完整对话记录

完整的 Agent 对话过程保存在 [index.html](./index.html) 中，可在浏览器中直接打开查看。

> 💡 该 HTML 文件是从 [Amp 分享页面](https://ampcode.com/threads/T-019ba1f4-c7b8-745d-ac20-8e00e322606e) 导出的离线版本。

## 🔗 相关链接

- [Amp 官网](https://ampcode.com) - Anthropic 的 Agentic 编码工具
- [Claude Opus 4.5 介绍](https://ampcode.com/news/opus-4.5) - 模型详细信息
- [原始视频](https://www.bilibili.com/video/BV14eiQBmEbN/) - B 站视频链接

## 📝 备注

- 此案例展示了 AI Agent 处理多步骤任务的能力
- Agent 能够自主决定使用什么工具来完成任务
- 整个过程无需人工干预，自动完成从视频到字幕的转换
