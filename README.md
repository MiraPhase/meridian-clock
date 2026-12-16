# 子午钟 · Meridian Clock

一只住在浏览器里的桌钟。按一下空格，它就下班去当番茄钟了。再按一下，轮到你上班。

[**打开子午钟 · Try it now**](https://miraphase.github.io/meridian-clock/)　·　[下载离线版](https://github.com/MiraPhase/meridian-clock/releases/latest/download/meridian-clock.zip)　·　[English](#english)

[![象牙白的 CF-01 指针与数字时钟](media/clock.jpg)](https://miraphase.github.io/meridian-clock/)

## 第一轮，先试 15 分钟

解压后双击 [docs/index.html](docs/index.html)。不需要联网、安装依赖或启动服务器。用鼠标点按键，或者在键盘上按 **空格 → 1 → 空格**。

| 按键 | 操作 |
| --- | --- |
| `Space` | 从时钟切到专注，开始、暂停或继续计时 |
| `1` `2` `3` | 选择 15、25、45 分钟，当前一轮会重置 |
| `R` | 重置本轮 |
| `M` | 切换时钟与专注，计时继续 |
| `T` | 切换象牙白与炭黑 |
| `S` | 打开或关闭声音 |

![按下暂停后，炭黑色专注界面会等待你回来](media/focus.jpg)

时钟能切换 12/24 小时、跳秒与扫秒。机身、表盘和按键分别由 CSS 与 SVG 绘制，按键声、走时声和完成提示由 Web Audio 合成。代码、样式和字体都在 HTML 里。想改指针手感，搜 `Spring`。想改机械按键的声音，找 `playKeyPress`。

偏好保存在此浏览器的本地存储中。正在计时的一轮和完成次数只在本次页面内有效。浏览器冻结后台页面或设备休眠时，响铃可能推迟。需要准点提醒时请同时设置系统闹钟。

## English

**CF-01** is an analog and digital desk clock with a focus timer. Download and unzip the release, then open `docs/index.html` directly. It works offline. No build, accounts or external requests.

Press **Space → 1 → Space** for a 15-minute session. Space pauses or resumes. Keys 1, 2 and 3 reset the session to 15, 25 or 45 minutes. Use R to reset, M to switch modes, T to change the finish and S for sound. The browser remembers preferences locally. Refreshing the page clears the current session and completion count. A suspended tab may delay the chime.

## 可选的计时测试 · Optional timer test

用 Playwright 的模拟时间测试完整倒计时、跨模式继续、暂停、重启和离线运行。测试工具仅供开发时使用。

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/focus.cjs
```

[MIT](LICENSE) · [字体与素材授权 / Asset credits](ASSETS.md) · [Mira](https://github.com/MiraPhase)
