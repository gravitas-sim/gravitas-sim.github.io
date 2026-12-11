#!/bin/bash
# Three passes of the page-measurement tool over the measured states of the Teach
# pages this record covers, on three trees: the one before the evidence kit and
# the Teach page were reordered (86ffff877^), the commit that reordered them
# (86ffff877) and the tree being measured now (HEAD). One tool run per state,
# nothing written to docs/surface-measurements.json (--print). Run from the root
# of the repository with nothing else running: a timing run and a browser gate
# never overlap.
#
#   docs/performance/teach-pages-measurements/measure.sh <output directory>
#
# The older trees are checked out as worktrees under the output directory, and
# the tool, its static server and the ledger of the tree being measured are
# copied into them, so all three trees are read by the same instrument and the
# same declared states. The directory gets states.txt, trees.txt, one pass<N>/
# directory for each tree (a JSON and a log for each state, and progress.txt
# with the exit status and one-minute load after each) and conditions.log.
set -u
OUT=${1:?output directory}
OUT=$(cd "$(dirname "$OUT")" && pwd)/$(basename "$OUT")
REPO=$(pwd)
mkdir -p "$OUT"
cat > "$OUT/states.txt" <<'S'
page:teaching#page
page:teaching#quickstart
page:evaluation#page
page:evaluation#fidelity
page:evaluation#concept
page:evaluation#usability
page:evaluation#export
page:submissions#page
page:submissions#files
route:teaching-activity#format
S
cat > "$OUT/trees.txt" <<S
before|$(git rev-parse 86ffff877^)
mid|$(git rev-parse 86ffff877)
tip|$(git rev-parse HEAD)
S
while IFS='|' read -r label sha; do
  if [ "$label" = tip ]; then
    TREE="$REPO"
  else
    TREE="$OUT/tree-$label"
    git worktree add --detach "$TREE" "$sha" > /dev/null 2>&1
    ln -s "$REPO/node_modules" "$TREE/node_modules"
    cp "$REPO/tools/surface-measure.mjs" "$REPO/tools/static-server.mjs" "$TREE/tools/"
    cp "$REPO/docs/surface-ledger.json" "$TREE/docs/surface-ledger.json"
    cp "$REPO/library/library.json" "$TREE/library/library.json"
  fi
  for pass in 1 2 3; do
    mkdir -p "$OUT/pass$pass/$label"
    echo "$label pass $pass start $(date -u +%FT%TZ) load $(cut -d' ' -f1-3 /proc/loadavg)" >> "$OUT/conditions.log"
    while read -r state; do
      row=${state%%#*}; id=${state##*#}
      f=$(echo "$state" | tr ':#' '__')
      (cd "$TREE" && node tools/surface-measure.mjs --only "$row#$id " --print) > "$OUT/pass$pass/$label/$f.json" 2> "$OUT/pass$pass/$label/$f.log"
      echo "$state $? $(cut -d' ' -f1 /proc/loadavg)" >> "$OUT/pass$pass/$label/progress.txt"
    done < "$OUT/states.txt"
    echo "$label pass $pass end $(date -u +%FT%TZ) load $(cut -d' ' -f1-3 /proc/loadavg)" >> "$OUT/conditions.log"
  done
  if [ "$label" != tip ]; then
    git worktree remove --force "$TREE" > /dev/null 2>&1
  fi
done < "$OUT/trees.txt"
echo done >> "$OUT/conditions.log"
