# GSAP Playground — reglas del proyecto

Sitio estático (HTML/CSS/JS puro) que demuestra cada módulo de GSAP 3.13 (todos los
plugins gratis) desde el CDN de jsDelivr. Dos páginas: `index.html` (11 módulos sueltos)
y `combos.html` (5 combinaciones). Sin build, sin npm: se sirve tal cual desde disco.

Desplegado en https://gsap.dibogomez.com (systemd + Cloudflare Tunnel, puerto **8001** en
el VPS porque wallapop ya usa el 8000). Deploy: `./deploy.sh` (rsync a `oracle` + restart).

## Servir en local

```bash
python3 -m http.server 8000        # sirve la raíz; recoge ediciones sin reiniciar
```

Para LAN/móvil: `--bind 0.0.0.0` y abre `http://<ip-lan>:8000`.

## Cambios de diseño (obligatorio)

1. **Esperar feedback del usuario** antes de commitear o dar por terminado un cambio de diseño.
2. **Siempre sacar screenshot** para verificar. Setup del usuario: viewport 320×632px, zoom 100%, DPR 2.
3. **Solo validación real:** el screenshot debe ser del sitio de verdad corriendo (levanta el
   server y condúcelo hasta el estado real que se cambia). **Prohibido** un HTML aparte que
   reconstruya el markup: no ve la interacción con el resto del CSS (padding del `body`, la nav
   sticky, el breakpoint móvil) y da falsos verdes.

### Cómo sacar el screenshot (probado en este entorno)

**CDP interactivo NO funciona aquí:** un Chrome con `--remote-debugging-port` muere con
exit 144 (lo mata el sandbox), lo lances como lo lances. No pierdas tiempo con websockets/CDP.
Lo que **sí** funciona es el one-shot `--screenshot` (arranca, pinta, sale):

```bash
google-chrome --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=320,632 \
  --virtual-time-budget=3500 \
  --screenshot=/ruta/salida.png "http://127.0.0.1:8000/"
```

`--force-device-scale-factor=2 --window-size=320,632` = el setup del usuario (DPR2, 320×632).
Sale un PNG de 640×1264. Sube `--virtual-time-budget` si necesitas que corran más animaciones.
Para desktop, cambia `--window-size` (p. ej. `1280,800`) y quita el `--force-device-scale-factor`.

El one-shot **no ejecuta clics, scroll ni JS de interacción**, así que para llegar a un estado
que normalmente requiere un tap/scroll se **edita temporalmente el disco** (el server sirve de
disco en cada request) y se **revierte tras la foto**:

- **Estado que dispara un botón** (una tween ya reproducida, un layout ya toggled): añade al
  final del JS un `setTimeout(() => document.querySelector("<btn>").click(), 800)` y sube el
  `--virtual-time-budget` para que dé tiempo.
- **Estado de ScrollTrigger** (algo que solo aparece tras hacer scroll): fuerza el scroll con
  un `setTimeout(() => document.querySelector("#seccion").scrollIntoView(), 500)` temporal, o
  sube `start`/`end` para que la sección esté ya en viewport.
- **Abrir un `<details>`/popover:** añade el atributo `open` en el HTML.
- **Revertir SIEMPRE:** deshaz el append/edición. Comprueba con `git diff` que no quedan restos
  antes de commitear.

Sigue siendo validación real (mismo CSS/markup/flujo), solo se fuerza el estado que un tap daría.

## Flujo de trabajo (obligatorio)

> **NUNCA trabajar sobre `main`. SIEMPRE crear rama ANTES de cualquier cambio.**

1. **Arrancar de `main` limpio.** Si `git status` no está limpio, **PARAR y avisar al usuario**.
   Si está limpio: `git checkout main && git pull`.
2. **Rama propia:** `git checkout -b feat/<lo-que-sea>`.
3. **Cambios + commits iterativos** en la rama.
4. **Cerrar sobre `main`:** 1 commit → merge fast-forward; varios → squash a uno. Push y borrar rama.

`main` es siempre desplegable y es lo que corre el VPS. Desplegar tras cerrar: `./deploy.sh`.

> **`fc` = "full cycle":** ejecuta el ciclo entero de una (rama → commits → cerrar sobre `main`
> → push + borrar rama → `./deploy.sh`), sin ir preguntando entre pasos.

## Estilo

- Ponytail/YAGNI: la solución más corta que funciona. stdlib y features nativas antes que código.
- Lógica no trivial deja un check runnable (`demo()` con `assert`, o un `test_*.py`).
