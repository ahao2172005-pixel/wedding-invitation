# 中式婚礼喜帖 H5

## 本地预览

解压后，用 Chrome、Edge 或 Safari 打开 `index.html`，整个项目不需要安装依赖或构建。保持 `index.html`、配置文件和 `assets/` 的相对位置。

也可以用 Python 3 在项目文件夹里启动本地服务器：

```sh
python3 -m http.server 8000
```

在同一台电脑访问 [http://localhost:8000/](http://localhost:8000/)。手机和电脑连同一个 Wi‑Fi 时，可以把网址中的 `localhost` 换成电脑的局域网 IP，端口仍用 `8000`。如本机防火墙拦截，请用电脑浏览器的设备模拟模式预览。

## 修改喜帖

日常内容集中在 `wedding.config.js`。用文本编辑器打开，改好后保存并刷新网页。

| 配置项 | 填写内容 |
| --- | --- |
| `groom`、`bride` | `name` 为姓名，`role` 为称呼，`introduction` 为简短介绍，`photo` 为单人照片 |
| `opening`、`story` | 首页两行标题、开场句、首页新人插画，以及分段故事 |
| `album` | 按顺序配置双人照片。每项填写 `src`、`alt`、`caption`，可选填优化加载用的 `thumbnail` |
| `wedding` | 婚礼日期 `date`、时间 `time`、酒店及厅名 `venue`、详细地址 `address`，以及结尾邀请词 |
| `wedding.schedule` | 每个环节的 `time`、`title`、`description`，可增删或调整顺序 |
| `wedding.mapUrl` | 把高德、百度、腾讯或其他地图的地点分享链接填进引号，建议用 HTTPS。留空时按钮会提示地图链接待补充 |
| `music` | `src` 为音频路径，`demo` 表示当前音频是试听示例 |

## 替换素材

- **单人照和相册照**放进 `assets/photos/`，例如 `assets/photos/groom.webp`。将对应条目的 `src` 换成这个相对路径。填写 `alt` 来描述照片中的人或场景，`caption` 是相册里显示的说明。可另外提供较小的 `thumbnail`，点开仍查看 `src` 的大图。文件名建议用英文、小写和连字符。
- **中式婚服卡通**放进 `assets/art/`，更新 `opening.coupleImage` 和 `opening.coupleAlt`。建议交付横向或方形、带透明背景、包含完整双人轮廓的 PNG 或 WebP，两人主体靠近画面中间并可见全身。后续制作定制形象，可准备每人一张光线均匀、五官清晰的正面照和一张半身或全身参考，附上喜欢的婚服、发饰、姿态。用于生成的参考照片可以私下提供，无需放入公开网页目录。
- **音乐**放进 `assets/audio/`，推荐 MP3 或 M4A。更新 `music.src` 并将 `music.demo` 改为 `false`。音乐在宾客点按后加载和播放，可在页顶暂停。没有音乐时可把 `src` 留空。
- 封面卡通根据两人的照片制作，网页目录仅包含生成的插画素材。礼堂、新人示例、相册占位图和试听音频也为本项目制作。页面无需加载外部图片、字体或其他第三方资源。

## 发布给亲友

可以使用 GitHub Pages 免费托管公开仓库。新建一个公开仓库，将本文件夹里需要上线的文件放在仓库根目录，使 `index.html` 位于所选发布分支的根目录。进入 **Settings → Pages** 选择 **Deploy from a branch**，分支选 `main`，目录选 `/(root)` 后保存。发布完成后，复制 Pages 显示的 HTTPS 网址，用手机打开检查，再发给亲友。更新配置或素材后，提交到同一分支即可重新发布。GitHub Pages 网页对公网可见，请只上传愿意公开分享的姓名、照片和婚礼信息。[GitHub Pages 官方步骤](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 待补充

- 双方姓名、称呼、各一段介绍、相识相知的故事。
- 每人一张单人照、数张双人照片和对应说明，以及定制卡通所需的参考照或成品插画。
- 正式婚礼日期、时间、酒店及厅名、地址、地图分享链接和各流程的具体时间。
- 希望播放且可用于公开网页的背景音乐。
