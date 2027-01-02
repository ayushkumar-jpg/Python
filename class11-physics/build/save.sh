#!/bin/bash
# bash build/save.sh "message"   commits and pushes this folder on the working branch
cd "$(dirname "$0")/.." || exit 1
git add -A . && git commit -q -m "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_015GcXWbd9LUDGaFD4sUEuyB"
for i in 1 2 3 4; do git push -q -u origin claude/magical-wright-4u02l4 2>&1 | tail -1 && break; sleep $((2**i)); done
git log --oneline | head -1
