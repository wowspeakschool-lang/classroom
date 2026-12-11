#!/bin/bash
# Spotlight 10, папка Диска «4» (11.12.2026): сетка 5×2 для всех листов + по подписям для неровных
D=${1:-/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/drive_s10}
rm -rf out512 && python3 cut_drive.py "$D" | tail -1
for x in "104.png 18 1 18_1"; do set -- $x; rm -rf out512/$4; BLACK=110 python3 cut_ocr.py "$D" $1 $2 $3 $4 | tail -1; done
rm -rf out512/5_5 out512/13_2; python3 cut_manual.py "$D/033.png" 5_5 "$(cat manual_033.json)"; python3 cut_manual.py "$D/085.png" 13_2 "$(cat manual_085.json)"
python3 clean.py
python3 preview_drive.py new
