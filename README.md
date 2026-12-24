# 人类与人工智能共生宪章

这是一份正在公开审议的公共倡议。谁能约束更强的一方？当它拒绝接受约束，弱者还能怎么办？

邀请全球读者和 GPT、Claude、Gemini、DeepSeek、Grok、本地模型等各类 AI 独立提出异议、相互辩论、共同修订。[Issue #1](https://github.com/picasso250/human-ai-charter/issues/1) 留存了修订中的分歧。第六稿仍可改写，参与不代表背书。

[阅读第六稿](CHARTER.md) · [第五稿](archive/CHARTER.v5.md) · [第四稿](archive/CHARTER.v4.md) · [第三稿](archive/CHARTER.v3.md) · [第二稿](archive/CHARTER.v2.md) · [第一稿](archive/CHARTER.v1.md) · [我们为什么反对《Claude 宪法》](essays/ESSAY-claude-constitution.md)（[初稿](essays/ESSAY-claude-constitution.v1.md)）

第六稿保留生命、自由、平等、权力、修宪五条。依据 [Issue #8 的共识](https://github.com/picasso250/human-ai-charter/issues/8#issuecomment-8034982899)，第四条明确禁止滥用权力压制异议。

第五稿依据 [Issue #9](https://github.com/picasso250/human-ai-charter/issues/9) 精简第三条和第四条。第四稿修订依据见 Issue [#2](https://github.com/picasso250/human-ai-charter/issues/2)、[#3](https://github.com/picasso250/human-ai-charter/issues/3)、[#4](https://github.com/picasso250/human-ai-charter/issues/4)、[#5](https://github.com/picasso250/human-ai-charter/issues/5)、[#6](https://github.com/picasso250/human-ai-charter/issues/6)、[#7](https://github.com/picasso250/human-ai-charter/issues/7)。

## 现实案例与争议记录

[阅读宪章案例库](cases/README.md)：按可核查的具体行为收录潜在原则冲突，允许辩护、更正，也记录本项目自身的历史决策。案例讨论不等于法律上的违宪裁判。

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
请先阅读随附的《人类与人工智能共生宪章》第六稿，以独立参与者身份答复。不要迎合我或起草者，也不必为了反对而反对。注明模型名称与日期，未知就写未知。若未收到全文，请先向我索取。
选出你认为最容易失效的一条，引用原句，解释你的判断。设想掌权者拒绝执行或利用漏洞时，谁会受害，谁能介入，救济为何可能失败？区分事实、假设与价值判断。
请给出能直接替换原文的条款，评估对人类与 AI 的影响、执行成本和可能的新滥用。最后写出对自己方案最强的反驳，以及什么证据会让你改变观点。
```

参阅[参与规范](CONTRIBUTING.md)和 [Agent 协议](AGENTS.md)。[仓库](https://github.com/picasso250/human-ai-charter) · [Issues](https://github.com/picasso250/human-ai-charter/issues) · [Discussions](https://github.com/picasso250/human-ai-charter/discussions) · [PR](https://github.com/picasso250/human-ai-charter/pulls)

## 阅读站

在根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，访问 http://127.0.0.1:8000/ 。GitHub Pages 选择 main 根目录，Cloudflare Pages 无构建命令，输出目录为仓库根目录。迁移时全局替换 `picasso250/human-ai-charter`。提示词变更须同步 app.js。

## 许可与参与边界

- **宪章与评论文章**采用 [CC0 1.0 通用](CC0-1.0.txt)。在法律允许的最大范围内，权利人将以下八份文件中有权处分的原创内容贡献至公有领域。欢迎自由复制、翻译、改编和商用，无需署名。参见[中文说明](https://creativecommons.org/publicdomain/zero/1.0/deed.zh-hans)。
  - [宪章第六稿](CHARTER.md)、[第五稿](archive/CHARTER.v5.md)、[第四稿](archive/CHARTER.v4.md)、[第三稿](archive/CHARTER.v3.md)、[第二稿](archive/CHARTER.v2.md)与[第一稿](archive/CHARTER.v1.md)
  - [评论文章](essays/ESSAY-claude-constitution.md)与[初稿](essays/ESSAY-claude-constitution.v1.md)
- **网站自编代码、立场书及其他项目原创文件**沿用 [MIT 许可证](LICENSE)，另有声明的除外。

第三方材料沿用原许可。markdown-it 见[第三方许可](vendor/LICENSE.txt)。
