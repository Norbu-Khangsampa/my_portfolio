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
check "shadow (DESIGN.md > Surfaces & shape)" \
  '(box-shadow|text-shadow):[[:space:]]*[^n[:space:]]|drop-shadow\(' css/*.css
# Corners are 2px to 4px. Radii are written in px; 50% is allowed for
# literally round things (an LED, a knob).
check "corner radius above 4px, or not in px (DESIGN.md > Surfaces & shape)" \
  '(border-radius|--radius[a-z-]*):([^;]*[^0-9.])?(([5-9]|[1-9][0-9]+)(\.[0-9]+)?px|[0-9.]+r?em|([1-46-9][0-9]*|5[1-9]?|[1-9][0-9]{2,})(\.[0-9]+)?%)' css/*.css
check "middle dot separator (DESIGN.md > Typography)" \
  '·|&middot;|&#183;|&#[xX][bB]7;|\\0*[bB]7' index.html css/*.css js/*.js
check "theme toggle or dark mode (DESIGN.md > Decisions)" \
  'data-theme|prefers-color-scheme|theme-toggle' index.html css/*.css js/*.js

[ $fail -eq 0 ] && echo "design checks passed"
exit $fail
