# 2.0.17-grok AVSOX 拼图与 JVS 来源

状态：待用户真机验证。开发分支 v2.0.17-grok，回退分支 v2.0.16，提交 31db441。

- AVSOX 保留原封面和已有图片，按编号及厂牌后台获取 JAVStore 拼图，使用持久缓存并优先处理屏幕内条目。
- AVSOX 与 JVS 默认显示封面，可切换拼图，保留编号按钮 1 / 2 / 3 / 4。
- 新增 JVS无码和 JVS有码。Reducing Mosaic 及破解无码归入 JVS无码。JAVStore 分类、搜索和详情页沿用 AVSOX 界面、收藏、历史及跨站补全。

验证：node --check；逐套运行 tests/run-all.sh 包含的 28 套回归测试，21 套 Node 和 7 套 Python 全部通过。tests/jvs2017-browser-regression.cjs 使用本地模拟页面和 Chromium 手机视口。另用 Playwright 手机视口检查真实 JAVStore 的无码列表、有码列表、搜索和详情页；AVSOX 原生卡片、自有列表和详情使用模拟 AVSOX 页面并读取真实 JAVStore 拼图。JAVStore 部分旧条目没有拼图。

剩余：用户真机验收。未经确认不标记为稳定版本。
