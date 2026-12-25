#!/usr/bin/env bash
#
# fetch-clips.sh — Downloads the REAL source demo footage for the
# "News & Trends" package (novakweb.fa · ai-video-dec-2026).
#
# HARD RULE (SKILL.md §6, News & Trends): every news video MUST embed a real
# demo clip from its source (X / YouTube / official tool site). This script pulls
# those exact clips 1:1 from the verified source URLs — no synthetic animation.
#
# Requirements (install on the machine that has internet):
#   - yt-dlp   : https://github.com/yt-dlp/yt-dlp
#   - ffmpeg   : https://ffmpeg.org/
#
# Usage:
#   ./fetch-clips.sh
#
set -euo pipefail
cd "$(dirname "$0")"

# ---- id -> "youtube_or_source_url|start_seconds|duration_seconds" ----------
# URLs are the official, verifiable demos cited in manifest.json.
declare -A CLIPS=(
  ["av-cover"]="https://www.youtube.com/watch?v=8Uf6OO-XG00|0|30"
  ["av-veo"]="https://www.youtube.com/watch?v=8Uf6OO-XG00|8|30"
  ["av-kling"]="https://x.com/Kling_ai/status/2132628290359742484|0|30"
  ["av-runway"]="https://www.youtube.com/watch?v=ei2PsDpPbB4|0|30"
)
REELS=(
  "av-reel-veo|https://www.youtube.com/watch?v=8Uf6OO-XG00|0|30"
)

mkdir -p public/clips public/reels

fetch_one() {
  local id="$1" url="$2" start="$3" dur="$4" out="$5"
  local tmp
  tmp="$(mktemp --suffix=.mp4)"
  echo ">> [${id}] downloading REAL footage from: ${url}"
  if ! yt-dlp -f "bv[height<=1080]+ba/best" -o "$tmp" "$url"; then
    echo "!! yt-dlp failed for ${id}. Check the URL / network. Aborting." >&2
    rm -f "$tmp"
    exit 1
  fi
  echo ">> [${id}] trimming: start=${start}s  duration=${dur}s  ->  ${out}"
  ffmpeg -y -ss "$start" -i "$tmp" -t "$dur" \
    -c:v libx264 -pix_fmt yuv420p -c:a aac -movflags +faststart \
    "$out"
  rm -f "$tmp"
  if [[ ! -s "$out" ]]; then
    echo "!! ${out} is missing or empty. Refusing to continue." >&2
    exit 1
  fi
  echo ">> [${id}] saved -> ${out}"
}

echo "== Fetching carousel slide footage (public/clips/) =="
for id in "${!CLIPS[@]}"; do
  IFS='|' read -r url start dur <<< "${CLIPS[$id]}"
  fetch_one "$id" "$url" "$start" "$dur" "public/clips/${id}.mp4"
done

echo "== Fetching reel footage (public/reels/) =="
for entry in "${REELS[@]}"; do
  IFS='|' read -r id url start dur <<< "$entry"
  fetch_one "$id" "$url" "$start" "$dur" "public/reels/${id}.mp4"
done

echo ""
echo "Done. Real source footage saved. Next: 'npm install' then 'npx remotion studio src/index.ts'."
