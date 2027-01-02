# 2.0.71-review 验收记录

核对 GitHub 111 个远端分支后，从 v2.0.70-review 的 `7180ebee080b169920e2b5db59ea085d7a445c7b` 开独立分支。正式版仍是用户确认过的 69，回退标签 v2.0.69-stable 指向 `e68528d62e9463ac08b2f9de44c20b0d2ae70bd0`。不移动 main、stable 或旧测试分支。71 脚本提交为 `82b9565`。

## 范围与复现

1. 原有「各站独立入口」允许配置浏览地址和关键词，更新任务仍按区域选站。现在更新调度和缺口查询读取同一项目的更新来源，使用临时的状态副本，不修改区域默认值。没有给 FC2 或 HEYZO 强制指定站点。
2. 以前长按「搜索」确实创建过管理面板，但导航面板层级更高，用户点不到复检和关闭。现在与导航同层并置于最前。另用触摸事件复现长按人物名称时松手误点「修改通用关键词」。对已识别的长按抑制本次松手合成的点击，不禁用正常短按。
3. 图片受阻不再一律显示正常绿色。暂时受阻显示橙色，连续受阻的判据见 FEATURES.md。FC2DB 在冷却期未发出查询，旧流程可能记成正常未找到，现记录冷却中并保留可重试状态。没有改变磁力上报标准或加入自动上传。
4. 站内系列、人物的目标搜索地址在各自站点相同，合并为「本站」。沿用原有关键词提取，搜索前可选择或修改关键词。
5. 长按系列和人物可独立设置自动补图。切回「跟随全局」删除该项覆盖字段，不清除图片和历史。设置作用于后续自动判断，不对既有记录批量触发补图。
6. 移除列表顶端「本页补图」及临时队列，保留单条手动操作。

## 测试范围

使用 Chromium 手机视口、合成 HTML 和模拟 GM 接口。新增 tests/release2071.py，保留原有偏好、扫描和触控用例，更新 63、68 测试的当前版本预期和 252 的本站按钮断言。63 的无原图场景改为用现存全局及分区开关启动。

- 模拟日本区默认 AVSOX、欧美区默认 1337。指定 FC2 使用 Sukebei 及专用词，欧美人物使用 BT4G，其他两项继续用原默认值。检查云快照序列化、本地恢复、关闭全局后独立开启、打开全局后独立关闭、手动覆盖、独立配置回退、同厂牌名称相似的误触发保护。
- 模拟 FC2DB 连续三条不同作品触发验证，前两条橙、第三条红，第四条处于冷却，累计请求仍为三次。手动复查成功转绿，新的单次受阻为橙。每条重复绘制四次，未增加请求。
- 检查 1337x、Sukebei、JavDB、AVSOX、JVS 无码及有码入口生成单个本站搜索。移动视口下实际操作未读列表的搜索管理面板、编辑关键词、跳转到模拟结果页及长按人物菜单。

## 限制

- `bash tests/run-all.sh` 的诊断、超时两项通过后，在 `tests/jvs2017-browser-regression.cjs:160` 失败。该历史用例要求版本严格为 2.0.49-grok，下一行还要求已停用的 Blogjav 权限。70 的执行记录有相同失败。未删除旧断言、未重新启用旧图源。总入口没有全绿。
- 未实测一加 13、Quetta、油猴、真实 FC2DB 限流、用户本机库或远端私有备份上传。分支测试不代表正式版验收。无明确归属且标题信息不足时仍会沿用全局策略。拦截统计按同一图源的真实请求累计，冷却倒计时沿用当前页面内机制。

## 最终回归

脚本语法和 git diff --check 通过。下列 38 个测试文件通过，包括总入口报错前完成的两个文件、单独运行成功的 35 个文件和修正等待后重跑成功的 71 专项。71 测试最初未提供模拟结果页，补充后并发时仍因固定等待 300 毫秒而提前断言。改用导航完成事件并检查实际查询参数，重跑通过。没有以超时跳过断言。中途一轮并发运行的 series221.py 曾收到 [1,3,3]，初轮及最终脚本重跑为预期的 [1,3]。多出一次请求的原因尚未确认，未改动 JVS 索引逻辑。

扫描回归中 10 轮无新增且存在旧缺口共 10 次 GET。HEYZO、FC2 均在一张原图加四张有效缓存时显示 5 个编号，额外补图查询为 0。以上是离线样例，不能推断真机速度。

- `tests/diagnostics-209.cjs`
- `tests/feeds222.py`
- `tests/gallery228.py`
- `tests/image-timeout244.cjs`
- `tests/interaction212.py`
- `tests/lists221.py`
- `tests/mobile203.py`
- `tests/mobile206.py`
- `tests/network-diagnostics-208.cjs`
- `tests/pause228.py`
- `tests/perf204.py`
- `tests/perf238.py`
- `tests/perf241.py`
- `tests/recent205.cjs`
- `tests/release2063.py`
- `tests/release2068.py`
- `tests/release2070.py`
- `tests/release2071.py`
- `tests/series221.py`
- `tests/stability211.py`
- `tests/verify-reload244.py`
- `tests/watch-monitor-200-regression.cjs`
- `tests/watch-monitor-227-regression.cjs`
- `tests/watch-monitor-231-regression.cjs`
- `tests/watch-monitor-248-regression.cjs`
- `tests/watch-monitor-249-regression.cjs`
- `tests/watch-monitor-250-regression.cjs`
- `tests/watch-monitor-251-regression.cjs`
- `tests/watch-monitor-252-regression.cjs`
- `tests/watch-monitor-continuation-regression.cjs`
- `tests/watch-monitor-dedupe-browser-regression.cjs`
- `tests/watch-monitor-dedupe-regression.cjs`
- `tests/watch-monitor-management-regression.cjs`
- `tests/watch-monitor-persistence-regression.cjs`
- `tests/watch-monitor-scan-regression.cjs`
- `tests/watch-monitor-selection-search-regression.cjs`
- `tests/watch-monitor-ui-regression.cjs`
- `tests/zoom224.py`
