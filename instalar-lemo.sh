#!/bin/sh
# Instala la librería Lemo-Opuscar en un contenedor nuevo (voz y música incluidas).
# Uso: sh instalar-lemo.sh      → queda en /root/lemo-opuscar
set -e
LIB=/root/lemo-opuscar
[ -d "$LIB/.git" ] || git clone --filter=blob:none https://github.com/lemomo-ai/lemo-opuscar.git "$LIB"
S="$LIB/plugin/skills/lemo-opuscar/scripts/setup.sh"
export LEMO_OPUSCAR_HOME="$LIB"
sh "$S"
sh "$S" deps voice music
echo "Lemo-Opuscar listo en $LIB"
