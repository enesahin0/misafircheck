#!/bin/sh
# Haritaları yeniden üretir: tools/build.sh <blender yolu> <varlık çalışma klasörü>
set -e
cd "$(dirname "$0")/.."
python3 tools/terrain.py
"$1" -b --factory-startup -P tools/bake.py | grep BAKED
python3 tools/pack.py "$2"
rm data/*.npy
