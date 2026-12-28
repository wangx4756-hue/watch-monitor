# 2.0.1 candidate review

- Script blob: `7b42b83e3685833dd25fb9572f6618c209bfed38`.
- Previous 2.0.0 review and main remain unchanged.
- Offline validation: Node syntax, 13 regression scripts, 240 checks, using local version-guard updates for 2.0.1. The new 201 suite and revised 228 suite are committed. No live-site or Android/Quetta verification was performed.
- Common picture identity, retained candidate images, preferred first image, foreground picture priority, valid-result reuse, plain result status and recent-update list.
- Older read entries missing a reliable new-discovery timestamp are not retroactively classified as recent; baseline items are excluded.
- Native sites can change externally. Actual source response parsing and layout must be validated on the device. This is a review candidate, not a stable release.
