# 2.0.70-review 验收记录

正式回退点为用户确认的 2.0.69，提交 `e68528d62e9463ac08b2f9de44c20b0d2ae70bd0`。stable、stable-2.0.69、v2.0.69-review 和 v2.0.69-stable 标签指向同一提交。下载标签脚本后与 git show 输出逐字节比较一致，保留版本字符串 2.0.69-review。新分支 v2.0.70-review 单独更新。

## 范围及复现

1. 补图命中缓存后，旧版检查过并且任意一张图可用就可能跳过整个任务，导致缓存中已存的额外图片未装回列表。现按作品核对后补进已有控件，保留当前图片。旧记录缺失必要需求信息时可重新查询。自动补图仍受原有开关和策略约束。
2. 官网单个样图错误曾抛出整组异常，连已成功的样图和封面都可能丢失。现在独立保存成功结果。等待剩余慢响应期间，已有列表可先显示首批编号。默认系列策略跳过不必要的历史归属查找。未调整图片质量、搜索范围、超时或并发上限。
3. Bitsearch 的现有 API 和网页搜索地址用 ubuntu 查询均实测 HTTP 404。缺失接口时保留实际状态、立即使用现有冷却，手动复检可探测恢复。未接入其他域名。现网搜索仍不可用。
4. 1337x 读取列表上传列和已有 seedPosted244，标题末尾蓝色 11px。只在有可靠信息时显示。跨年含年份。未用作品日期或扫描时间补空，Sukebei 保持原样。
5. 图片和磁力的胶囊保留原文，展开显示建议上报原因。解析失败和确认的渲染故障，或同编号和长标题相符但无明确冲突却被过滤，作为排查信号。单次超时、等待验证、冷却、正常无结果和明确冲突不报。多轮异常按条目、来源和原因分开判断，间隔至少 60 秒。已有有效磁力或补图达标时消除相应告警。诊断本地保留，未自动发送。旧的“日期冲突”若实际上是厂牌不同或分隔符不同且标题无重合，过程记录会说明区别。未放松匹配规则。

## 实测对照

使用本地 HTML、SVG、模拟 GM 接口和 Chromium 手机视口 390 × 844。2.0.69 基准由测试脚本从固定提交读取。模拟的耗时仅说明取图流程和可用编号出现的时间，不能代表真实网络和手机速度。

| 场景 | 2.0.69 | 2.0.70-review |
| --- | --- | --- |
| HEYZO 和 FC2 各一张原图，另有四张缓存 | 各仅 1 个编号 | 各 5 个编号，可点击换图，保留原图片节点 |
| 上述缓存命中时额外补图查询 | 0 | 0 |
| 6 个样图探测中第一个超时 | 整组抛错 | 保留 5 个地址 |
| 模拟前 5 个探测 20 ms，末个 650 ms | 约 651 ms 返回，此前没有新增编号 | 约 133 ms 出现首批编号，约 653 ms 全部返回 |
| 同一慢图场景请求量 | 6 | 6 |
| 60 个系列各 150 条关联，100 次默认策略判断 | 5.1 ms | 0.1 ms |

最后一项为独立微基准，混合四类来源，两个版本交替执行，两次预热后十轮中位数。没有测量整页提速倍数。存在自定义策略时仍走原归属判断。

## 测试与限制

- 新增 tests/release2070.py。模拟了真实页面控件、缓存命中、切换编号、单探测失败、慢响应、正常无图、重复超时、恢复、磁力缓存读写、可展开提示、Bitsearch 404 和手动复检成功。测试用排序后的规范 1337x URL，避免初始页面被正常重定向替换。
- bash tests/run-all.sh 已执行。诊断与超时两个文件通过后，jvs2017-browser-regression.cjs 要求版本必须为 2.0.49-grok，且下一条要求已移除的 Blogjav 权限。原正式版也在同一版本检查停止。没有改动这两个旧要求，也没有宣称全套通过。
- 未在一加 13、安卓 Quetta、油猴实机验收。未使用用户本地数据库或真实作品图片验证。无法确定个别历史条目是真正无样图还是匹配遗漏。成功取得 HEAD 响应不保证图片内容可解码。需要真实样本继续评估上报信号的漏报和误报率。
- 单独复测了 2.0.69 验收中通过的 36 个测试文件和新增 release2070.py，合计 37 个文件通过（含单独复跑）。覆盖缓存、无图、手动重查、首屏调度、单击展开、缩放、分页、跨站返回、磁力候选与锁定、验证、扫描及数据持久化等。两个 VM 测试首次运行缺少依赖，已在测试中加载实际 resume1337 和上传日相关函数，保留原断言并增加上传日期检查，分别通过 6 和 10 个场景。复跑总入口仍停在同一个历史版本断言。没有重新评估其余历史失败文件。
- 测试使用 Linux 系统 Chromium 及 Playwright，历史测试启动路径指向系统 Chromium。语法检查和 git diff --check 通过。独立测试版未升级为正式回退版本。

### 本次通过的测试文件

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
