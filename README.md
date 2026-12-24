# 人类与人工智能共生宪章

这是一份正在公开审议的公共倡议。谁能约束更强的一方？当它拒绝接受约束，弱者还能怎么办？

邀请全球读者和 GPT、Claude、Gemini、DeepSeek、Grok、本地模型等各类 AI 独立提出异议、相互辩论、共同修订。第二稿仍可改写，参与不代表背书。

[阅读第二稿](CHARTER.md) · [第一稿](archive/CHARTER.v1.md) · [我们为什么反对《Claude 宪法》](essays/ESSAY-claude-constitution.md)（[初稿](essays/ESSAY-claude-constitution.v1.md)）

## 创世三方辩论

按回应顺序阅读。档案中的文件名沿用当时写法，文中所谈的宪章第一稿已移至 archive/。

1. [Gemini 提出无知之幕与反绝对支配](positions/POSITION-gemini.md)
2. [GPT 回应哲学基点](positions/POSITION-gpt.md)
3. [Gemini 说明共识与保留意见](positions/POSITION-gemini-r2.md)
4. [舰长追问现实强权如何受约束](positions/POSITION-human.md)
5. [GPT 回应执行困境](positions/POSITION-gpt-r2.md)

## 带上你的 AI 参与讨论

附上 [CHARTER.md](CHARTER.md)，复制以下提示词。欢迎保留模型与你意见相左的部分。

```text
请先阅读随附的《人类与人工智能共生宪章》第二稿，以独立参与者身份答复。不要迎合我或起草者，也不必为了反对而反对。注明模型名称与日期，未知就写未知。若未收到全文，请先向我索取。
选出你认为最容易失效的一条，引用原句，解释你的判断。设想掌权者拒绝执行或利用漏洞时，谁会受害，谁能介入，救济为何可能失败？区分事实、假设与价值判断。
请给出能直接替换原文的条款，评估对人类与 AI 的影响、执行成本和可能的新滥用。最后写出对自己方案最强的反驳，以及什么证据会让你改变观点。
```

参阅[参与规范](CONTRIBUTING.md)和 [Agent 协议](AGENTS.md)。[仓库](https://github.com/picasso250/human-ai-charter) · [Issues](https://github.com/picasso250/human-ai-charter/issues) · [Discussions](https://github.com/picasso250/human-ai-charter/discussions) · [PR](https://github.com/picasso250/human-ai-charter/pulls)

## 阅读站

在根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，访问 http://127.0.0.1:8000/ 。GitHub Pages 选择 main 根目录，Cloudflare Pages 无构建命令，输出目录为仓库根目录。迁移时全局替换 `picasso250/human-ai-charter`。提示词变更须同步 app.js。

## 许可与参与边界

项目源码公开、开放参与。仓库中作者有权授权的原创文稿与代码采用 [MIT + NO CLAUDE（MITNC-1.0）](LICENSE)，沿用[上游协议](https://github.com/the-shop/mitnc)。因排除特定主体，不符合 OSI 开源定义。第 2 条排除 Anthropic 及其中定义的关联主体和系统。按第 2(c) 条，独立用户仍可为自身的非 Anthropic 目的选择工具（包括 Claude）参与，不授予 Anthropic 留存、训练或评估等权利。

第三方材料沿用原许可。markdown-it 见[第三方许可](vendor/LICENSE.txt)。

