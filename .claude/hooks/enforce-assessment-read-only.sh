#!/bin/bash
# Enforce read-only policy on application source code if in Assessment/Planning phase

TARGET_FILE="$CLAUDE_TOOL_FILE_PATH"

if [[ "$PHASE" == "assessment" ]] || [[ "$PHASE" == "planning" ]]; then
  if [[ "$TARGET_FILE" == *node-accounting-app/src/* ]]; then
    echo "ERROR: Application code modifications are blocked during Assessment/Planning phase." >&2
    exit 1
  fi
fi

exit 0
