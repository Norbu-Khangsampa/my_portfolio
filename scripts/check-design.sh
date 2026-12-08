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
  '(jsdelivr\.net/npm|unpkg\.com|esm\.sh)/[^"'"'"']+@[0-9]+(/|"|'"'"')' index.html projects/*.html js/*.js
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
  '·|&middot;|&#183;|&#[xX][bB]7;|\\0*[bB]7' index.html projects/*.html css/*.css js/*.js
check "theme toggle or dark mode (DESIGN.md > Decisions)" \
  'data-theme|prefers-color-scheme|theme-toggle|light dark' index.html projects/*.html css/*.css js/*.js

# Colour: only the eleven palette hexes, written once in css/tokens.css
palette='f3f5f8|e7ecf1|cfd7e0|0e1116|4e5866|0a0d10|1c232b|e6edf3|8b98a8|ff4d1c|10d68e'
if grep -noE '#[0-9a-fA-F]{3}([0-9a-fA-F]{3}([0-9a-fA-F]{2})?)?\b' index.html projects/*.html css/*.css assets/*.svg \
    | grep -viE ":#($palette)\$"; then
  echo "FAIL: colour outside the palette (DESIGN.md > Colour)"
  fail=1
fi
check "rgb, hsl, color-mix or gradient (DESIGN.md > Colour)" \
  '(rgba?|hsla?|color-mix|(linear|radial|conic)-gradient)\(' index.html projects/*.html css/*.css js/*.js
check "border not 1px solid (DESIGN.md > Colour, --hairline)" \
  'border(-(top|right|bottom|left))?(-style)?:[^;]*(dashed|dotted|double|groove|ridge|inset|outset)|border(-(top|right|bottom|left))?(-width)?:[[:space:]]*([0-9]*\.[0-9]+|[02-9][0-9]*|1[0-9]+)(px|rem|em)' css/*.css

check "font-family not from a --font token (DESIGN.md > Typography)" \
  'font-family:[[:space:]]*([^vi[:space:]]|i[^n])' css/style.css
check "decimal or Project 01 numbering instead of FIG. labels (DESIGN.md > Typography)" \
  '>[[:space:]]*(0[0-9]\.[0-9]+[[:space:]]*<|Project 0[0-9])' index.html projects/*.html

check "smooth scrolling (DESIGN.md > Motion)" \
  'scroll-behavior:[[:space:]]*smooth' css/*.css
# Hover rules sit inside @media (hover: hover) and (pointer: fine), where this
# stylesheet indents them; an unindented :hover is ungated
check "hover not gated to hover-capable pointers (DESIGN.md > Interaction)" \
  '^[^[:space:]/*].*:hover' css/*.css

# Media size limits: loops 1.5 MB each, the short demo 4 MB
for f in assets/*-loop.mp4 assets/*-loop.webm; do
  if [ -f "$f" ] && [ "$(wc -c < "$f")" -gt 1572864 ]; then
    echo "$f"; echo "FAIL: loop over 1.5 MB (DESIGN.md > Media)"; fail=1
  fi
done
if [ -f assets/demo-30s.mp4 ] && [ "$(wc -c < assets/demo-30s.mp4)" -gt 4194304 ]; then
  echo "FAIL: assets/demo-30s.mp4 over 4 MB (DESIGN.md > Media)"; fail=1
fi

[ $fail -eq 0 ] && echo "design checks passed"
exit $fail
