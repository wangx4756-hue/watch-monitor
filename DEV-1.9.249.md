# 1.9.249 release checkpoint

Baseline: 1.9.248, main head f9813fc3f78339470f239165f4bd803b7d0461f6, script blob c013586e709bd4bf47681e943de039a74bb825b6.

Candidate script blob: ea7d8e3b2b7af2aae78032ce772226112b7bd137.

- [x] Return and tap responsiveness: visual open before heavy work, drain pending reads on pagehide; home back closes panel.
- [x] Stable collection and detail controls: no delayed removal, independent native bookmark, detail pages excluded from list collapse logic.
- [x] Compact source/resolution/size with expandable original diagnosis; valid live link kept distinct from uncertain fallback.
- [x] Manual search: Bitsearch and BTDig, combined review, configure participation by long press; no auto replacement.
- [x] Shared comparison UI: exact hash grouping, independent versions, highlighter retained; more information folded.
- [x] Explicit management affordance on local records; existing long-press operation retained.
- [x] Node syntax check and eight offline regression suites (199 tests) passed, including seven new 249 tests.

Verification limits: handset/Quetta and live-site behavior not tested; combined search uses existing known adapters; custom unsupported templates are explicitly listed for manual opening rather than falsely reported as searched; no measured latency improvement or blanket UI guarantee.

No wholesale database migration, no automated selection changes, no unused-feature deletion. Preserve 1.9.248 history and the user's 1.9.227 rollback.
