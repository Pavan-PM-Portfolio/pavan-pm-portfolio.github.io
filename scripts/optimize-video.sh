#!/usr/bin/env bash
# Run this whenever you swap in a NEW background video. The shipped one is already optimized.
# Scroll-scrubbing is only smooth when every frame is a keyframe; this re-encodes
# public/video/portfolio-background.mp4 in place (backup kept) as all-intra H.264 with no audio.
# If the new video is not 24 fps, update FPS in src/components/CinematicVideo.tsx. Requires ffmpeg.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=public/video/portfolio-background.mp4
cp "$SRC" "${SRC%.mp4}.original.mp4"
ffmpeg -y -i "${SRC%.mp4}.original.mp4" -an -c:v libx264 -preset slow -crf 23 -g 1 -keyint_min 1 -sc_threshold 0 -r 24 \
  -pix_fmt yuv420p -movflags +faststart "$SRC"
echo "Done. Backup: ${SRC%.mp4}.original.mp4 (delete it before committing if you keep the new one)."
