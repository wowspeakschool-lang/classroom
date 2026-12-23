#!/bin/bash
# публикация media/x2 на обе площадки + коммит classroom: up_push.sh "сообщение"
M="$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01TVzVUEdGkYTyD8nN3ioNLY"
(cd /home/user/wowspeak-platform && git sparse-checkout add public/trainer/media/x2 2>/dev/null; git add public/trainer/media/x2 && git commit -qm "$M" && git pull -q --rebase && git push -q origin HEAD:main && echo main ok)&
(cd /home/user/gp && git sparse-checkout add trainer/media/x2 2>/dev/null; git add trainer/media/x2 && git commit -qm "$M" && git pull -q --rebase && git -c push.negotiate=true push -q origin HEAD:gh-pages && echo pages ok)&
(cd /home/user/classroom && git add -A && git commit -qm "$M" && git push -q origin HEAD:claude/charming-volta-8wralr)& wait
