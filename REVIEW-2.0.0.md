# 2.0.0 review checkpoint

Base: main 1.9.252, blob a8706737b6020b11f8c61ee11cbaf17a48c650eb. Candidate script blob 1eab230ed53c74a2ae7e41d64f028d5ea5341eed.

Implemented: grouped lookup controls, region-specific editable metadata destinations, long-press management, custom URL templates with categories and on-demand navigation, normalization/collection backup integration, multi-image candidate cache and sequential display, per-item calibration, conservative rendered-only dedupe for exact undated title variants, bottom control layout changes. Existing state keys and encrypted backup flow unchanged.

Validation: node --check; twelve local synthetic regression suites (255 PASS lines, including seven new tests). Legacy test version guards were extended locally to cover 2.0.0 without altering assertions. No live third-party queries, mobile Tampermonkey/Quetta test or real cloud backup test was performed.

Remaining: verify phone UI, pagination and return positions; verify behavior of each site's preview layouts including legacy/native views; check direct metadata endpoints (current defaults use site-restricted public metadata search); custom supplemental destinations are template-based navigation only, new arbitrary result parsing adapters are not implemented; verify actual cloud backup configuration/success on user device. Manual calibration selections are stored locally per item; not part of existing collection backup. Do not replace main until release checks and limitations are accepted. main remains 1.9.252.
