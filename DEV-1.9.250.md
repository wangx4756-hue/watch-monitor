# 1.9.250 development checkpoint
Baseline: 1.9.249; script blob ea7d8e3b2b7af2aae78032ce772226112b7bd137.

- [x] Inline title dates inherit the title font size; standalone date cells use 17px.
- [x] Persistent collection/detail bar isolated from mutable 115 slot; native toolbar updates preserve download band; status can wrap.
- [x] Targeted performance: lazy reference links, single display-mode query, preserve live download controls. No background queue, matching, data storage or download strategy changes.
- [x] JavaScript syntax and 205 offline regression checks across nine suites passed.
- [ ] Real Android/Quetta rendering and measured latency: requires handset verification.

Final script blob: da82c80875a5ab8349151a33ab0c26f350788142. Rollback baseline 1.9.227 retained.
