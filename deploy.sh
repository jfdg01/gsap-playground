#!/usr/bin/env bash
# Despliega el sitio estatico (main) al VPS y reinicia el servicio.
# Ejecutar desde la raiz del repo.
set -e
rsync -az index.html combos.html style.css main.js combos.js gsap.service oracle:~/gsap/
# el unit instalado vive en /etc/systemd/system: reinstalalo por si cambio ExecStart
ssh oracle 'sudo cp ~/gsap/gsap.service /etc/systemd/system/gsap.service \
  && sudo systemctl daemon-reload && sudo systemctl restart gsap && systemctl is-active gsap'
echo "desplegado -> https://gsap.dibogomez.com"
