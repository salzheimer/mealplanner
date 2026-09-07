#!/bin/bash
input=$(cat)
file_path=$(echo "$input" | python3 -c "import json,sys; print(json.load(sys.stdin).get('tool_input',{}).get('file_path',''))" 2>/dev/null)

case "$file_path" in
  */frontend/src/*.ts|*/frontend/src/*.tsx) ;;
  *) exit 0 ;;
esac
[[ -f "$file_path" ]] || exit 0

rel_path=$(python3 -c "import os,sys; print(os.path.relpath(sys.argv[1], sys.argv[2]))" "$file_path" "$(pwd)/frontend")
output=$(cd frontend && npx --no-install eslint "$rel_path" 2>&1)
status=$?
if [ $status -ne 0 ]; then
  echo "eslint findings for $file_path (CI doesn't run frontend lint today):" >&2
  echo "$output" >&2
  exit 2
fi
exit 0
