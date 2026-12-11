#!/bin/bash
# Three passes of the page-measurement tool over the two measured states of the
# reference pages (the validation page and the glossary), one tool run per row,
# nothing written to docs/surface-measurements.json (--print). Run it from the
# root of the tree to be measured, with nothing else running: a timing run and a
# browser gate never overlap.
#
#   docs/performance/reference-page-costs/measure.sh <output directory>
#
# The directory gets pass1/ to pass3/ (one JSON and one log per row) and
# conditions.log (the time and one-minute load at the start and end of each pass).
set -u
OUT=${1:?output directory}
mkdir -p "$OUT"
for pass in 1 2 3; do
  mkdir -p "$OUT/pass$pass"
  echo "pass $pass start $(date -u +%FT%TZ) load $(cut -d' ' -f1-3 /proc/loadavg)" >> "$OUT/conditions.log"
  for row in page:validation page:glossary; do
    f=$(echo "$row" | tr ':' '_')
    node tools/surface-measure.mjs --only "$row#page " --print > "$OUT/pass$pass/$f.json" 2> "$OUT/pass$pass/$f.log"
    echo "$row exit $? load $(cut -d' ' -f1 /proc/loadavg)" >> "$OUT/pass$pass/progress.txt"
  done
  echo "pass $pass end $(date -u +%FT%TZ) load $(cut -d' ' -f1-3 /proc/loadavg)" >> "$OUT/conditions.log"
done
echo done >> "$OUT/conditions.log"
