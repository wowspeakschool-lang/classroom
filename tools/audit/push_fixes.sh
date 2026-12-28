#!/bin/bash
# media/fixes на обе площадки + коммит classroom: push_fixes.sh "сообщение"
M="$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01TVzVUEdGkYTyD8nN3ioNLY"
(cd /home/user/wowspeak-platform && git add public/trainer/media/fixes && git commit -qm "$M" && git pull -q --rebase --autostash && git push -q origin HEAD:main && echo main ok)&
(cd /home/user/gp && git add trainer/media/fixes && git commit -qm "$M" && git pull -q --rebase && git -c push.negotiate=true push -q origin HEAD:gh-pages && echo pages ok)&
(cd /home/user/classroom && git add -A && git commit -qm "$M" && git push -q origin HEAD:claude/charming-volta-8wralr)& wait
cd /home/user/classroom; git rev-parse HEAD; git status -sb | head -2
