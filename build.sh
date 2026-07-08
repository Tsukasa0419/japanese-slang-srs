#!/bin/bash
# Build script: copy index.html to www/ with absolute API URLs for native app

mkdir -p www

# Replace relative /api/ paths with absolute Vercel URL
sed 's|/api/jisho|https://japanese-slang-srs-blue.vercel.app/api/jisho|g' index.html > www/index.html

echo "Built www/index.html"
