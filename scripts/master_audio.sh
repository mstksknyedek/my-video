#!/usr/bin/env bash
# Master a rendered Short's audio to YouTube's loudness (about -14 LUFS, true peak below -1 dBTP).
# The video stream is copied untouched. Two passes: measure, then a linear gain to -14 LUFS so the
# limiter (true-peak ceiling -2 dBTP, 4x oversampled measurement) never has to pump.
#
#   scripts/master_audio.sh out/ham.mp4 out/video.mp4
#
# The last lines print the mastered file's measured loudness ("Input" = the file being measured).
set -euo pipefail
in="$1"; out="$2"
pre="acompressor=threshold=-18dB:ratio=3:attack=5:release=120"
olc=$(ffmpeg -hide_banner -i "$in" -af "$pre,loudnorm=I=-14:TP=-2:LRA=9:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$olc" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
ffmpeg -y -loglevel error -i "$in" -c:v copy \
  -af "$pre,loudnorm=I=-14:TP=-2:LRA=9:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=192000,alimiter=limit=0.70:attack=1:release=60:level=false,aresample=48000" \
  -c:a aac -b:a 192k -ar 48000 "$out"
ffmpeg -hide_banner -i "$out" -af loudnorm=print_format=summary -f null - 2>&1 | grep -E "Input Integrated|Input True Peak"
