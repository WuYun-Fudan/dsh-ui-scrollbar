# dsh-ui-scrollbar

[English](README.md) | 中文

一个 DeepSeek Harness（DSH）Web 客户端 bundle，把滚动条加宽、加深，让右侧那条滑块**可以拖**。

DSH 原本的轨道只有 5px，滑块颜色和底色对比度约 1.3:1，所以右边缘那条滚动条实际上看不见，只剩滚轮。本插件改的是主题自己就在读的四个变量：

| 变量 | 改前 | 改后 |
| --- | --- | --- |
| `--dsh-scrollbar-width` | 5px | 12px（可以按住拖的命中区） |
| `--dsh-scrollbar-thumb-border` | 0px | 每侧 2px，露出 8px 的药丸 |
| `--dsw-alias-scrollbar-bg-l1/l2` | 中性 200 / 700（约 1.3:1、1.7:1） | 中性 400 / 600（约 2.5:1、2.4:1） |
| `--dsw-alias-scrollbar-hover-l1/l2` | 中性 300 / 600 | 中性 500 / 550（约 3.9:1） |

没有重写任何 `::-webkit-scrollbar` 规则，所以菜单（6px 轨道）、任务管理器（9px 轨道）这类自己定宽度的面板保持原样，只继承更强的颜色与内缩。

## 安装

**从插件索引装（最省事）**：DSH 里打开 **插件 → 发现 → 添加索引源**，填：

```text
https://wuyun-fudan.github.io/dsh-ui-scrollbar/index.json
```

然后在卡片上安装 `dsh-ui-scrollbar`，重启 DSH。

**从本地克隆装**：

```sh
git clone https://github.com/WuYun-Fudan/dsh-ui-scrollbar.git
```

然后在 DSH 里 **插件 → 添加插件 → 本地目录**，选克隆下来的文件夹。上面索引用的 Git 规格是同一种装法的另一种写法：`git+https://github.com/WuYun-Fudan/dsh-ui-scrollbar.git#v1.0.0`。

DSH 在启动时装配插件图，所以新装的 bundle 要重启一次 DSH 才会出现该行；之后刷新页面即可。

## 效果

没有设置项。装好重启后，会话正文、侧栏列表、文件树、弹窗的右边缘都是一条 12px 轨道里 8px 可见的滑块，悬停再深一档，深浅色主题都覆盖。

## 限制

- Firefox 没有 `::-webkit-scrollbar`：轨道宽度仍是系统细条，只有配色变清楚。
- macOS 上如果系统设置选的是「滚动时显示滚动条」，浏览器用覆盖式滚动条并忽略 `::-webkit-scrollbar` 样式，宽度由系统决定。
- 轨道加宽会让可滚动内容区右侧多占 7px。会话输入框的浮层按同一个变量对齐；左侧工作区列表行的右内边距从 1px 变为 0；subagent 谱系菜单的滑块本来就被菜单裁成细条，观感不变。
- 只改善可见性与命中范围，不改变滚轮和键盘的滚动速度。

## 仓库结构

| 路径 | 用途 |
| --- | --- |
| `cordis.patch.yml` | 插入 `ui-scrollbar` 这一行 Loader 条目 |
| `index.js` | 宿主侧（空实现，功能全在客户端样式表） |
| `client.js` | 客户端侧：通过 `ctx.effect` 挂载变量覆盖 |
| `locale/*.json` | 插件行的标题、描述与详情文档路径 |
| `docs/DETAIL.md`、`docs/DETAIL.en.md` | 插件管理里显示的详情文档 |
| `docs/index.json` | GitHub Pages 提供的插件索引 |

MIT 许可。