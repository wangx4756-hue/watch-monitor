# 2.0.72-review 验收记录

基准为 GitHub 的 v2.0.71-review（e34ed3d141b92127409d23a5cf8497a2ca02dda7）。开发前与推送前核对的 112 个分支一致。仅新增 v2.0.72-review，正式回退点 v2.0.69-stable（e68528d）不动。未改用户存储键、脚本名称、站点权限和下载方式。

## 执行结果

- 251e764 统一来源开关及复检，修正近期筛选。原面板和油猴设置有两套写入路径，旧复检可能复用刚查过的结果。现在手动复检合并在途任务，最多两路，并保持禁用状态。短按搜索仍显示链接，长按及「更多 → 磁力搜索源」打开相同面板。
- 1597df7 在原有缓存和空闲调度上预读一张可见卡片的直链单图。命中时跳过加载中绘制，过时切换只取消独占任务。回退图短时复用。保留原有 8 张缓存限额和校准。ImageTwist 先排除已知防盗链占位再清除失败记录。没有降低原图规格。
- 1597df7 校验 FC2DB 页面编号和候选链接。仅明确串号时拒绝，标题无编号时仍可取图。保留磁力匹配策略，未扩大到猜测同名作品。增加本地读图与找种统计，按真实请求轮次辅助判断哪些来源有用，不上传查询数据。
- 4666ba5 保留诊断原有的两段展开顺序，页面退出时写入待保存的统计。更新近期列表模拟数据，独立覆盖确认时间和作品日期。
- b77c72a 每次确定搜索来源顺序时只读一遍开关和旧偏好。无跨轮快照，开关、排序、冷却变更下一次立即生效。

## 实测数据

Chromium 移动视口，合成 HTML、SVG 和 GM 接口。release2072.py 在一张主图和四条已有地址的条件下，模拟样图 350 毫秒延迟，列表稳定后留 1150 毫秒空闲，比较点击到换图完成。每次测试都显示 5 个编号，额外找图查询 0，主图与第 2 图合计两次图片请求。四次独立运行包含并行回归时的 CPU 竞争，单位为毫秒。

| 条目 | 71 首切的四次结果 | 72 首切的四次结果 | 71 → 72 中位数 |
|---|---|---|---|
| HEYZO | 402、580、440、610 | 31、13、110、29 | 510 → 30 |
| FC2 | 393、411、442、943 | 16、14、10、75 | 426.5 → 15 |

这是预读已完成的收益。用户立刻点、视口外、网站受阻、源站无响应或未取得图片地址时，仍可能等待。回切第 2 图均不重复下载，耗时随浏览器负载波动，未证明每次都更快。

perf204.py 的 24 条列表中，71 → 72 的首次 GM 读数为 331 → 165，再次为 268 → 98。首次均有 6 次详情请求和 6 次图片请求。再次显示时两版都不请求详情，图片请求为 0 → 1。预读会在用户没切换时消耗少量额外流量。没有测得真机发热、电量或内存收益。

## 核验边界

- 使用模拟触摸操作，12 像素横向抖动能打开，32 像素移动取消。复检两次同时触发只跑一轮，验证禁用项复检后仍关闭、真实复查清除冷却、部分解析单列提醒。模拟站点返回错误编号时不取错误详情，可用候选进入正常匹配。
- 真实扫描合并函数复现首次静默建库、后续检测到新增、读过后再扫描不刷新时间。近期更新按确认时间，近期未读增加未读条件。旧已读记录无确认时间时不会按发布日期猜回。历史补扫标识只对新版记录有效。
- 统计以本地当前脚本观察到的结果为准。读图耗时包括缓存及回退，按第一请求域名归组，不等同于单个服务器耗时。唯一命中只比较当轮正常完成的来源，不保证未查询的来源没有同一项。命中率和人工核实过的准确率是不同指标。
- 对现有域名做了可达性抽查。当前网络下 Bitsearch 公开接口测试查询返回 HTTP 404，BTDig 首页返回 503，FC2DB 及 img401.imagetwist.com 根地址返回 403。根地址响应不能用于断定具体图片失效，也不能说明手机上一定不可用。未增加新源，未绕过验证。
- 未验证一加 13、安卓 Quetta、真实油猴、用户私有库、真实作品的逐图归属、线上验证码通过和实际云端上传。历史版本和测试分支均保留。

## 测试与未通过项

已实际执行 bash tests/run-all.sh，入口在完成 diagnostics-209.cjs 和 image-timeout244.cjs 后于 jvs2017-browser-regression.cjs 第 160 行失败。该文件要求 2.0.49-grok，下一行还要求已停用的 Blogjav 权限。随后按文件分别执行，避免前一项失败遮住后续结果。保留所有历史测试。2063 和 2068 的发布元信息预期更新到当前分支，recent205 与 mobile205 按本轮确认时间要求更新样例，保留独立日期解析、已读和收藏断言。新增 release2072.py 和 source-settings-2072.cjs。

旧用例中的 9 个运行或断言差异均用 71 脚本复跑，同一类失败也能重现。只说明失败先于 72 存在，不能据此判定旧功能全部正常。

- auto2046 的旧样图夹具没有得到预期的 originals。diagnostics2047 仍要求出现 Blogjav。pictures2045 预期额外访问一次详情并设置 partial224，未满足。后者的缺图和异常边界仍待核实。
- watch-monitor-228 和 release2039 依赖已改动的默认启用来源。perf239 断言 14 次请求，实测两版都是 11 次，并发峰值为 2。
- mobile207 的底栏文字、review222 的按钮颜色与旧要求不同，release2044 等待已取消的独立返回按钮。当前移动触控和返回另由 interaction212、zoom224 及版本回归覆盖。

全轮共执行 83 个测试文件，按每个文件最后一次运行计，41 个通过、42 个未通过。脚本最后一次设置优化后重新执行总入口及 38 个适用的独立文件，另单跑新设置用例与 3 个受影响的历史用例。没有把旧版断言失败算作通过。没有在此分支恢复已停用的来源或取消旧测试。

通过的扫描测试含 40 个场景。移动浏览器还覆盖可见行优先、补图开关、重新找图、锁定、旧配置升级、备份拒绝损坏数据、恢复、验证让路、四角拖动和页面位置恢复。语法检查与 git diff --check 通过。

### 通过（41）

diagnostics-209.cjs、feeds222.py、gallery228.py、image-timeout244.cjs、interaction212.py、lists221.py、mobile203.py、mobile205.py、mobile206.py、network-diagnostics-208.cjs、pause228.py、perf204.py、perf238.py、perf241.py、recent205.cjs、release2063.py、release2068.py、release2070.py、release2071.py、release2072.py、series221.py、source-settings-2072.cjs、stability211.py、verify-reload244.py、watch-monitor-200-regression.cjs、watch-monitor-227-regression.cjs、watch-monitor-231-regression.cjs、watch-monitor-248-regression.cjs、watch-monitor-249-regression.cjs、watch-monitor-250-regression.cjs、watch-monitor-251-regression.cjs、watch-monitor-252-regression.cjs、watch-monitor-continuation-regression.cjs、watch-monitor-dedupe-browser-regression.cjs、watch-monitor-dedupe-regression.cjs、watch-monitor-management-regression.cjs、watch-monitor-persistence-regression.cjs、watch-monitor-scan-regression.cjs、watch-monitor-selection-search-regression.cjs、watch-monitor-ui-regression.cjs、zoom224.py

### 未通过，依赖固定版本或其测试前缀（30）

jvs2017-browser-regression.cjs、release2027.py、release2029.py、release2030.py、release2031.py、release2032.py、release2033.py、release2034.py、release2035.py、release2036.py、release2037.py、release2038.py、release2040.py、release2041.py、release2042.py、release2048.py、release2049.py、release2050.py、release2051.py、release2052.py、release2053.py、release2054.py、release2055.py、release2059.py、release2060.py、release2061.py、release2062.py、watch-monitor-2018-regression.cjs、watch-monitor-2019-regression.cjs、watch-monitor-2020-regression.cjs

### 未通过，依赖旧工作目录（3）

release2056.py、release2057.py、release2058.py

### 未通过，运行差异见上文（9）

auto2046.py、diagnostics2047.py、mobile207.py、perf239.py、pictures2045.py、release2039.py、release2044.py、review222.py、watch-monitor-228-regression.cjs
