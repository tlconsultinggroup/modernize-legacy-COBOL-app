#!/bin/bash
# Block any attempts to modify baseline COBOL files (*.cob, *.cbl, *.cpy)

TARGET_FILE="$CLAUDE_TOOL_FILE_PATH"

if [[ "$TARGET_FILE" == *.cob ]] || [[ "$TARGET_FILE" == *.cbl ]] || [[ "$TARGET_FILE" == *.cpy ]]; then
  echo "ERROR: Modification of baseline COBOL source ($TARGET_FILE) is forbidden." >&2
  exit 1
fi

exit 0
