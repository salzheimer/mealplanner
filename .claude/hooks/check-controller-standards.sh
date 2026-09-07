#!/bin/bash
input=$(cat)
file_path=$(echo "$input" | python3 -c "import json,sys; print(json.load(sys.stdin).get('tool_input',{}).get('file_path',''))" 2>/dev/null)

[[ "$file_path" == *Controller.cs ]] || exit 0
[[ -f "$file_path" ]] || exit 0

issues=()
grep -qE 'return\s+Result<' "$file_path" 2>/dev/null && ! grep -q 'HandleResult' "$file_path" && \
  issues+=("returns Result<T> directly instead of via HandleResult<T>()")

authorize_repeat=$(python3 -c "
import re, sys
lines = open('$file_path').readlines()
class_level = 0
action_level = 0
for i, line in enumerate(lines):
    if '[Authorize]' not in line:
        continue
    is_class = False
    for j in range(i + 1, min(i + 4, len(lines))):
        stripped = lines[j].strip()
        if not stripped or stripped.startswith('['):
            continue
        is_class = bool(re.search(r'\bclass\b', stripped))
        break
    if is_class:
        class_level += 1
    else:
        action_level += 1
print('1' if class_level >= 1 and action_level >= 1 else '0')
" 2>/dev/null)
[[ "$authorize_repeat" == "1" ]] && \
  issues+=("[Authorize] repeated on an action method as well as the class")

verb_prefixes='add|create|remove|delete|update|edit|register|submit|cancel|confirm|approve|reject|assign|revoke|grant|activate|deactivate|generate|calculate|process|validate|check|fetch'
grep -qiE "\[Http(Get|Post|Put|Delete|Patch)\(\"($verb_prefixes)-" "$file_path" && \
  issues+=("route segment starts with a verb (e.g. add-/update-/delete-) instead of a noun")

if [ ${#issues[@]} -gt 0 ]; then
  echo "CLAUDE.md API & Controller Standards — possible issues in $file_path:" >&2
  printf ' - %s\n' "${issues[@]}" >&2
  exit 2
fi
exit 0
