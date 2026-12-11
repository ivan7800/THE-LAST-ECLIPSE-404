#!/bin/sh
cd "$(dirname "$0")" || exit 1
python3 scripts/serve.py || xdg-open ./THE-LAST-ECLIPSE-404-beta.html
