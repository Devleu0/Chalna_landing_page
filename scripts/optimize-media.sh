#!/usr/bin/env bash
# 원본 캡처(mp4, png)를 웹용으로 변환한다. ffmpeg 필요.
# 사용: scripts/optimize-media.sh <원본 폴더>
set -euo pipefail
SRC="${1:?원본 폴더 경로를 넘겨 주세요}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/assets"
mkdir -p "$OUT/video" "$OUT/img"

# Unity 에디터 창째로 녹화한 영상(1920x1032)은 게임 화면만 잘라낸다.
# 창 제목·계정 표시가 함께 공개되지 않게 하기 위한 것.
EDITOR_CROP="crop=1596:894:162:113,"

video() { # video <원본> <이름> [필터 접두] [포스터 시각(초)]
  ffmpeg -y -loglevel error -i "$SRC/$1" -map_metadata -1 \
    -vf "${3:-}scale=1280:720" -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p \
    -c:a aac -b:a 96k -movflags +faststart "$OUT/video/$2.mp4"
  ffmpeg -y -loglevel error -ss "${4:-5}" -i "$OUT/video/$2.mp4" -frames:v 1 -q:v 3 "$OUT/video/$2.jpg"
}

image() { # image <원본> <이름>
  ffmpeg -y -loglevel error -i "$SRC/$1" -map_metadata -1 -vf "scale='min(1600,iw)':-2" -q:v 3 "$OUT/img/$2.jpg"
}

video "잠입 시퀀스와 학.mp4" stealth "" 16
video "적 뚫고 문 열기.mp4" gate "" 3
video "주먹 전투.mp4" fist "$EDITOR_CROP" 14
video "화살 쳐내기.mp4" arrow "$EDITOR_CROP" 8

image "타이틀.png" title
image "찰나 돌입.png" chalna
image "마킹.png" marking
image "잔상.png" afterimage
image "가드.png" guard
image "먹 이펙트.png" ink
image "자객.png" assassin
image "메뉴.png" menu
image "배경.png" sense
image "배경2.png" color
echo "완료: $OUT"
