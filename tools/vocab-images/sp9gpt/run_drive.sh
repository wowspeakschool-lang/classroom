#!/bin/bash
# Нарезка листов из папки Диска «тренажер» (09.12.2026): общий проход + трудные листы по OCR подписей
D=${1:-/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/drive_tr}
rm -rf out512 && python3 cut_drive.py "$D" | tail -1
for x in "31.png 8 2 8_2" "45.png 11 4 11_4" "54.png 13 2 13_2" "59.png 14 1 14_1" "60.png 14 2 14_2" "78.png 16 4 16_4" "092.png 9 1 9_1" "093.png 9 2 9_2" "099.png 19 1 19_1" "100.png 19 2 19_2" "109.png 99 109 99_109" "119.png 4 4 4_4" "120.png 4 4 4_4_v2" "122.png 6 2 6_2" "110.png 99 110 99_110" ; do
  set -- $x; rm -rf out512/$4; python3 cut_ocr.py "$D" $1 $2 $3 $4 | tail -1
done
python3 cut_manual.py "$D/124.png" 99_124 "$(cat manual_124.json)"
python3 preview_drive.py; python3 preview_drive.py new
