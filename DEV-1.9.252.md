# 1.9.252 development checkpoint
Baseline: 1.9.251, blob 8b6178451201fed3b4e848e7c3c6e81a303bb25c.
Release script blob: a8706737b6020b11f8c61ee11cbaf17a48c650eb.
- [x] UI: same title date font, black names, remove title follow shortcuts, direct single unfavorite.
- [x] Site-search labels, date-free series and editable individual person selection.
- [x] 1337 homepage preview queue with progress; full multi-table handling and existing search behavior retained.
- [x] Optional daily encrypted private GitHub backup, opt-in; no credentials exported; old phone backup retained; conflict protection.
- [x] Node syntax check and 227 offline regression scenarios, including actual encryption roundtrip and simulated GitHub API. No live phone or live backup upload tested.
Cloud requires a separate initialized private repository and a repository-restricted fine-grained PAT (Contents read/write), plus a saved backup password. Never use the public code repository. Backup includes the core local database and collection, not runtime caches or downloaded videos. Retain original password and repository history. Browser running/visible required.
