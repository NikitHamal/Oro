#!/bin/sh
# Build every version, then publish to the gh-pages branch of NikitHamal/Oro:
#   /          v3 (default)
#   /v1/       v1
#   /v2/       v2
#   /v3/       v3
set -e
npx vite build
TARGET=v1 npx vite build
TARGET=v2 npx vite build
T=$(mktemp -d)
mkdir -p "$T/v1" "$T/v2" "$T/v3"
cp dist/index.html "$T/index.html"
cp dist/index.html "$T/v3/index.html"
cp dist-v1/v1/index.html "$T/v1/index.html"
cp dist-v2/v2/index.html "$T/v2/index.html"
touch "$T/.nojekyll"
cd "$T"
git init -q -b gh-pages
git add -A
git -c user.name="NikitHamal" -c user.email="iamnikithamal@gmail.com" commit -q -m "Oro"
git remote add origin https://github.com/NikitHamal/Oro.git
GIT_ASKPASS=/tmp/gitenv.sh GIT_TERMINAL_PROMPT=0 git push -q -f origin gh-pages
