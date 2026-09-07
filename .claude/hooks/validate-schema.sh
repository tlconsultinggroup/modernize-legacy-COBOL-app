#!/bin/bash
# Validate target-state schema for account models / JSON data files

TARGET_FILE="$CLAUDE_TOOL_FILE_PATH"

if [[ "$TARGET_FILE" == *node-accounting-app/data/*.json ]]; then
  if command -v jq >/dev/null 2>&1; then
    jq . "$TARGET_FILE" >/dev/null 2>&1
    if [ $? -ne 0 ]; then
      echo "ERROR: Invalid JSON schema in $TARGET_FILE" >&2
      exit 1
    fi
  fi
fi

exit 0
