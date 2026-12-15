#!/bin/sh
# Uso: render_scene.sh <carpeta-escena> <nombre-salida>
# Render rápido de Lemo-Opuscar (720p sin supersampling), reescalado a 1080p y masterizado a -14 LUFS.
set -e
D=$1; OUT=$2; LIB=/root/lemo-opuscar; export LEMO_ANGLE=swiftshader
cd $LIB
node core/render/video.mjs "$D" --fps 24 --workers 4 --size 1280x720 --q 'fast=1' --out "$D/out/video.mp4"
LU=$(ffmpeg -hide_banner -nostats -i "$D/out/mix.wav" -af ebur128=peak=true -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}')
GAIN=$(python3 -c "print(round(-14.0 - ($LU), 2))")
ffmpeg -hide_banner -v error -y -i "$D/out/video.mp4" -i "$D/out/mix.wav" -map 0:v -map 1:a -vf "scale=1920:1080:flags=lanczos" -c:v libx264 -preset medium -crf 21 -pix_fmt yuv420p -movflags +faststart -af "volume=${GAIN}dB,alimiter=limit=0.87:level=disabled:attack=5:release=60" -c:a aac -b:a 192k -ar 48000 -shortest "$D/$OUT"
echo "LISTO $D/$OUT gain=${GAIN}dB"
