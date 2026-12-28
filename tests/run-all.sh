#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export PYTHONDONTWRITEBYTECODE=1
unset MEASURE_BASE
node --check watch-monitor.user.js
for t in tests/*.cjs; do
  echo "RUN $t"
  node "$t"
done
for t in tests/*.py; do
  echo "RUN $t"
  python -u "$t"
done
git diff --check
echo "ALL SUITES PASSED"
