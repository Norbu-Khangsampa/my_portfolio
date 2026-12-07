#!/bin/sh
# Checks the code against the rules in DESIGN.md that can be matched by text.
# Run from the repo root: sh scripts/check-design.sh
fail=0

check() {
  # $1 = description, $2 = extended regex, rest = files
  desc=$1; pattern=$2; shift 2
  if grep -nE "$pattern" "$@"; then
    echo "FAIL: $desc"
    fail=1
  fi
}

check "ease-in or transition: all (DESIGN.md > Motion)" \
  'ease-in([^-]|$)|transition:[[:space:]]*all' css/*.css js/*.js
check "CDN import not pinned to an exact version (DESIGN.md > Motion)" \
  '(jsdelivr\.net/npm|unpkg\.com|esm\.sh)/[^"'"'"']+@[0-9]+(/|"|'"'"')' index.html js/*.js
check "press scale deeper than 0.98 (DESIGN.md > Motion)" \
  ':active.*scale[(:][[:space:]]*0\.(9[0-7]|[0-8])' css/*.css
check "uppercase labels (DESIGN.md > Typography)" \
  'text-transform:[[:space:]]*uppercase' css/*.css

[ $fail -eq 0 ] && echo "design checks passed"
exit $fail
