#!/usr/bin/env bash
# The measurement matrix of docs/performance/offline-readiness.md, one probe at a
# time. Usage: run-all.sh TIP_STAGE PRIOR_STAGE OUT_DIR
set -u
TIP=$1; PRIOR=$2; OUT=$3
HERE=$(cd "$(dirname "$0")" && pwd)
run() { # scenario profile runs
  node "$HERE/probe.mjs" --tip "$TIP" --prior "$PRIOR" --scenario "$1" --profile "$2" --runs "$3" --out "$OUT" || echo "FAILED $1 $2"
}
for sc in s0 s1 s2; do run $sc healthy 7; done
for sc in s3 s4 s5 s6; do run $sc healthy 5; done
for sc in s0 s1 s2 s3 s4 s5 s6; do run $sc low-end-laptop 5; done
for sc in s0 s1 s2 s3; do run $sc mid-range-phone 3; done
run s1 classroom-80 3
echo "ALL DONE"
