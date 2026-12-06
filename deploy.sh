#!/bin/sh
# Build both pages and publish them as one commit on the gh-pages branch of NikitHamal/Oro.
#   /     the original landing page
#   /v2   the scroll film
set -e
npx vite build
npx vite build --mode v2
T=$(mktemp -d)
mkdir -p "$T/v2"
cp dist/index.html "$T/index.html"
cp dist-v2/v2/index.html "$T/v2/index.html"
touch "$T/.nojekyll"
cd "$T"
git init -q -b gh-pages
git add -A
git -c user.name="NikitHamal" -c user.email="iamnikithamal@gmail.com" commit -q -m "Oro"
git remote add origin https://github.com/NikitHamal/Oro.git
GIT_ASKPASS=/tmp/gitenv.sh GIT_TERMINAL_PROMPT=0 git push -q -f origin gh-pages
