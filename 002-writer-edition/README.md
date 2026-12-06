# 字里行间 · 作家气质测试

参考 [导演气质测试](http://director-test.test.upcdn.net/index.html) 的「12 题 → 匹配创作者 → 再测一次」交互，制作的原创作家版本。采用纸张、书封与朱砂色的文学编辑设计，无第三方字体、图片、追踪或运行时依赖。

## 本地运行

需要 Python 3；测试需要 Node.js 20 或更高版本。无需安装依赖。

```sh
cd 002-writer-edition
npm start
# http://localhost:4173
npm test
```

## 玩法

- 12 道原创题目，涵盖现实/想象、疏离/温情、克制/浓烈、日常/哲思、线性/迷宫、个体/众生六个维度，每维两题。
- 每维取两题平均值，与 12 位作家的编辑设定风格向量计算平方距离，取最近者。同分固定顺序，所有结果均可到达。
- 支持上一题、返回封面、重测、原生分享与复制链接；答案编码在链接片段中，接收者可以复现同一个结果。无服务器收集答案。
- 结果含原创气质解读、书籍推荐与六维图示。仅供娱乐，不是心理学模型或专业评估。

## 部署

通过 Cloudflare Pages Direct Upload 独立部署本目录，不影响仓库已有案例。使用已有 Pages 项目时：

```sh
npx wrangler@4.50.0 pages deploy . --project-name writer-edition --branch main
```

首次部署先运行 `npx wrangler@4.50.0 pages project create writer-edition --production-branch main`。使用 Cloudflare 支持的环境变量提供令牌，不要写入源码。使用 Account API Token 时还需要设置 `CLOUDFLARE_ACCOUNT_ID`（当前项目为 `7ad933fcf2d70e34be9bd8836e606c3d`），避免 CLI 查询用户 memberships 失败。
