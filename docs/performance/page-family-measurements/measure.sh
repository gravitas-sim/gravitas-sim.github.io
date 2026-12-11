#!/bin/bash
# Three passes of the page-measurement tool over every measured state of the rows
# the seven page-family prompts (489 to 495) own, one tool run per row, nothing
# written to docs/surface-measurements.json (--print). Run from the repository
# root with nothing else running: a timing run and a browser gate never overlap.
#
#   docs/performance/page-family-measurements/measure.sh <output directory>
#
# The directory gets states.txt, pass1/ to pass3/ (one JSON and one log per row,
# and progress.txt with the exit status and one-minute load after each row) and
# conditions.log (the time and load at the start and end of each pass).
set -u
OUT=${1:?output directory}
mkdir -p "$OUT"
node -e "
const l=require('./docs/surface-ledger.json');
for(const r of l.rows) if(r.owner>=489&&r.owner<=495) for(const m of (r.measure||[])) console.log(r.owner+'|'+r.id+'|'+m.id);
" > "$OUT/states.txt"
for pass in 1 2 3; do
  mkdir -p "$OUT/pass$pass"
  echo "pass $pass start $(date -u +%FT%TZ) load $(cut -d' ' -f1-3 /proc/loadavg)" >> "$OUT/conditions.log"
  while IFS='|' read -r owner row id; do
    f=$(echo "$row" | tr ':' '_')
    node tools/surface-measure.mjs --only "$row#$id " --print > "$OUT/pass$pass/$f.json" 2> "$OUT/pass$pass/$f.log"
    echo "$owner $row $? $(cut -d' ' -f1 /proc/loadavg)" >> "$OUT/pass$pass/progress.txt"
  done < "$OUT/states.txt"
  echo "pass $pass end $(date -u +%FT%TZ) load $(cut -d' ' -f1-3 /proc/loadavg)" >> "$OUT/conditions.log"
done
echo done >> "$OUT/conditions.log"
