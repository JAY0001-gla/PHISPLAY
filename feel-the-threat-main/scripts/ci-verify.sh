#!/usr/bin/env bash
# Run on a disposable, internet-enabled, private CI runner. No deployment.
set -Eeuo pipefail
cd "$(dirname "$0")/.."
mkdir -p ci-results
printf 'step\tstatus\texit\n' > ci-results/status.tsv
failed=0
run() {
  local name=$1 rc=0; shift
  "$@" >"ci-results/$name.log" 2>&1 || rc=$?
  # Preserve full logs as artifacts without flooding the runner console.
  if [[ "$name" == lint ]]; then tail -c 12000 "ci-results/$name.log"; else cat "ci-results/$name.log"; fi
  if ((rc)); then
    printf '%s\tFAIL\t%s\n' "$name" "$rc" >>ci-results/status.tsv
    failed=1
  else
    printf '%s\tPASS\t0\n' "$name" >>ci-results/status.tsv
  fi
  return "$rc"
}
run versions bash -c 'node --version; npm --version' || exit 1
# Model tests can be collected even if package resolution is unavailable.
run regression npm run test:rooms || true
run dependency-repair npm run release:repair || exit 1
run install npm ci --no-audit --no-fund || exit 1
run security-gate node scripts/release-check.mjs --installed || exit 1
# Preserve the resolver output for review; do not automatically commit or publish it.
cp package.json package-lock.json ci-results/
run source-audit npm run audit:source || true
run typecheck npm run typecheck || true
run lint npm run lint || true
run build npm run build || true
run dependency-audit npm audit --audit-level=high || true
run browser-tools npm install --prefix .qa-tools --no-save --package-lock=false playwright || exit 1
run browser-install .qa-tools/node_modules/.bin/playwright install --with-deps chromium || exit 1
# Dev QA is intentionally NOT a production security or performance test.
export PHISPLAY_QA_URL=http://127.0.0.1:5173
export PHISPLAY_QA_MODE=development
# Launch a separate process group so cleanup reaches npm and its Vite child.
setsid npm run dev -- --host 127.0.0.1 --port 5173 --strictPort >ci-results/dev-server.log 2>&1 &
server_pid=$!
trap 'kill -- -"$server_pid" 2>/dev/null || true' EXIT
wait_server() {
  for ((i=0;i<90;i++)); do
    kill -0 "$server_pid" 2>/dev/null || return 1
    if curl --silent --fail --max-time 5 "$PHISPLAY_QA_URL/" -o /dev/null; then return 0; fi
    sleep 2
  done
  return 1
}
run server-readiness wait_server || exit 1
run browser-qa timeout 60m npm run qa:browser || true
printf 'Production staging, normal-motion review, audio review, user testing and performance measurements are not covered by this workflow.\n' >ci-results/remaining.txt
exit "$failed"
