#!/usr/bin/env bash
# Builds the app with a marker in every secret variable and no reachable database, then fails if a
# marker (or a real value from .env) ended up in the build. .output is committed on deploy.
set -euo pipefail
cd "$(dirname "$0")/.."

NAMES=(NUXT_CONTACT_API_ENDPOINT NUXT_CONTACT_API_KEY DATABASE_URL AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY
  AWS_S3_BUCKET AWS_S3_BUCKET_DIR AWS_S3_BASE_URL ADMIN_EMAIL NUXT_IAM_URL NUXT_IAM_APP_ID NUXT_IAM_APP_SECRET
  ANTHROPIC_API_KEY ANTHROPIC_BASE_URL)

# Built outside the repository so the tracked .output is left alone.
out="$(mktemp -d)"
trap 'rm -rf "$out"' EXIT

vars=()
for name in "${NAMES[@]}"; do vars+=("$name=SENTINEL_$name"); done
vars+=("DATABASE_URL=postgres://u:SENTINEL_DATABASE_URL@127.0.0.1:1/x")
env "${vars[@]}" BUILD_OUTPUT_DIR="$out" npx nuxt build >"$out.log" 2>&1 || { tail -40 "$out.log"; rm -f "$out.log"; exit 1; }
rm -f "$out.log"
[ -f "$out/server/index.mjs" ] || { echo "FAIL: nothing was built in $out"; exit 1; }

failed=0
for name in "${NAMES[@]}"; do
  if grep -rqF "SENTINEL_$name" "$out"; then echo "FAIL: the build-time value of $name is in the build"; failed=1; fi
done

# Values are never printed.
if [ -f .env ]; then
  while IFS='=' read -r name value || [ -n "$name" ]; do
    [[ "$name" =~ ^[A-Z_]+$ ]] || continue
    value="${value%\"}"; value="${value#\"}"
    [[ " ${NAMES[*]} " == *" $name "* && ${#value} -ge 8 ]] || continue
    if grep -rqF -- "$value" "$out"; then echo "FAIL: the .env value of $name is in the build"; failed=1; fi
  done < .env
fi

[ "$failed" -eq 0 ] && echo "OK: no secrets in the build"
exit "$failed"
