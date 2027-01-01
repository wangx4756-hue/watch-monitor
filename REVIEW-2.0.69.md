# 2.0.69-review 验收记录

基准为远端 v2.0.68-grok，提交 c81707a69e8f3b4b82dd43dfae3861a7525ffbe9。正式回退标签 v2.0.63-stable 保持不变。仅独立测试分支。

## 修改及继承

1. 沿用 2.0.68 移除横条的修复。统一列表外框、标题内边距，清除原站单元格内框。模拟 Sukebei 原生边框及 1337x 图集宽度、Sukebei 居中通过。其他列表复用公共规则，未逐站目测。
2. 全局关图时 Sukebei 列表旧入口拒绝第二个图片块，整页队列又不启动。原版模拟点标题只出现操作区，未建立图集。现在单行复用队列，已在队列中时提升优先级。HEYZO、FC2 单击、收起、重新打开、其他行不展开通过。1337x 和 JavDB 重开时补查预览容器是否缺失。
3. 复用已绑定的标题链接，减少重复取标题、整表去重和顶部控件移动。无改动画质、找图源和并发限制。
4. 正常进度与正常无结果绿色，异常或失效红色。验证了原文字及计算颜色。
5. 至 9. 保留 2.0.68 的下划线身份隔离、可选本站磁力、长按管理、失败冷却及复检、BT4G 验证提示与手动入口、BTSOW 自动默认关闭。Chromium 模拟通过，包含候选选择、锁定及重新核查。
10. 沿用初次定位，排除隐藏行，手动滑动立即取消延迟校正。首次定位、手动返回顶部、历史回退通过。

## 性能样本

Chromium 手机视口 390 × 844，所有页面请求由本地 HTML 和 SVG 替代。各 74 行，两个版本同浏览器交替运行，两轮预热后比较十轮中位数。测量单轮 gxt2053SukebeiFc2Dedupe 和 refreshNativeRows，不包含网站网络时间。

| 项目 | 2.0.68 | 2.0.69 |
|---|---:|---:|
| 单轮标题查找调用 | 444 | 148 |
| HEYZO | 12.45 ms | 3.10 ms |
| FC2 | 10.55 ms | 2.20 ms |

不能外推整页加载提速比例或真机温度变化。未实测真实图源、验证服务、全部站点布局和一加 13 的 Quetta 与 Tampermonkey 组合。

## 回归范围

执行 node --check、git diff --check、bash tests/run-all.sh。总入口在 jvs2017-browser-regression.cjs 的固定 2.0.49-grok 版本断言终止，基准也失败。另逐一启动全部 79 个测试文件。保留历史失败，不为通过旧测试恢复旧业务。release2068.py 对 63 到 68 的代码差异使用固定提交，对当前脚本运行浏览器检查。release2063.py 使用 24 行确保有屏外样本，按队列启动时的高度判定可视行。interaction212.py 和 lists221.py 并行时超时，串行重跑通过。zoom224.py 在模拟请求结束后再注入 AVSOX 卡片以避免失败回调覆盖测试数据。


按测试文件计，含单独重跑，基准 34 个通过，候选版 36 个通过、43 个未通过。候选版未通过的文件在基准上也未通过。两版部分测试的版本门槛及样本不同，不能据此断言全部功能无回归。单独重跑的缩放测试通过了 1337x、导航页、AVSOX、两种大图四角拖动及返回位置。

以下 26 个文件直接遇到历史版本检查。其余 17 个包括旧路径、共享旧脚本断言、已移除的 Blogjav、旧按钮和默认来源规则、模拟请求及点击等待等，未逐一证实原因。未通过的文件中，后续断言可能没有执行。

### 直接版本检查

jvs2017-browser-regression.cjs、release2027.py、release2029.py、release2030.py、release2031.py、release2032.py、release2033.py、release2034.py、release2035.py、release2036.py、release2037.py、release2048.py、release2049.py、release2050.py、release2051.py、release2052.py、release2053.py、release2054.py、release2055.py、release2059.py、release2060.py、release2061.py、release2062.py、watch-monitor-2018-regression.cjs、watch-monitor-2019-regression.cjs、watch-monitor-2020-regression.cjs

### 其他未通过

auto2046.py、diagnostics2047.py、mobile205.py、mobile207.py、perf239.py、pictures2045.py、release2038.py、release2039.py、release2040.py、release2041.py、release2042.py、release2044.py、release2056.py、release2057.py、release2058.py、review222.py、watch-monitor-228-regression.cjs
