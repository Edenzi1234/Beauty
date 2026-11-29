#!/usr/bin/env bash
# Re-renders everything (stills + videos) with the product photo and the logo.
set -euo pipefail
cd "$(dirname "$0")/../.."
D=marketing/eden-beauty-shop-bell
node $D/logo.cjs
node $D/render.cjs $D/bell-rubber-base.png $D/logo-beautyshop.png
node $D/video.cjs  $D/bell-rubber-base.png $D/logo-beautyshop.png
