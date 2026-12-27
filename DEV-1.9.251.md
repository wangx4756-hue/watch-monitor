# 1.9.251 merged development stages 2 and 3
Baseline 1.9.250 (da82c80875a5ab8349151a33ab0c26f350788142).

- [x] Selected-text combined search from the selection toolbar and existing search menu; editable query, shared configured sites and comparison results, manual review only for partial titles.
- [x] Navigation: avoid repeated global mode resetting, deduplicate back pane lookup, close search/selection overlays with cancellation, defer expensive native refresh/preview hydration until after paint, preserve live nav DOM when unchanged.
- [x] Confirmed unread changes patch only affected row badges/actions and counters, preserving loaded previews and expansion. Fall back to full render on different revision, incompatible view or patch failure.
- [x] Bounded exact-content normalized snapshot memo; fresh clones, independent read ledger/receipt/lease checks intact; render-scoped statistics memo and avoid unnecessary file-size reads; correct cache invalidation on collection updates.
- [x] Preserve 1.9.250 date styles and independent favorite/detail controls; allow their AVSOX actions through native row event delegation.
- [x] JavaScript syntax plus 215 offline regression checks across 10 suites passed. No actual sites fetched or user data changed by tests.
- [ ] Android/Quetta device display and measured latency still require real-device verification. Local Chromium test could not start because the Chromium executable was missing. No claim of browser integration passing.

No changes to automatic supplement matching/order or persisted data schema; no features deleted. Full body rendering remains for different views and incompatible data, while confirmed unread changes use local patches. No wholesale architecture rewrite. Stable rollback 1.9.227 preserved.
Final script blob: 8b6178451201fed3b4e848e7c3c6e81a303bb25c.
