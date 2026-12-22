# CLAUDE.md — Visiones Ocultas

Este repositorio tiene dos cosas:
1. La **web** (raíz: `index.html`, `api/`, `[municipio].js`, `vercel.json`…), que es un proyecto aparte. No la toques salvo que te lo pidan.
2. El canal de YouTube **Visiones Ocultas** (todo lo demás).

## El usuario
- Habla **español**. Responde siempre en español, claro y sin tecnicismos.
- Quiere resultados directos, **en minutos y no en horas**. No le preguntes en cada paso: haz el trabajo completo y enséñalo al final.
- Si dice **"pásame" un short o un vídeo, quiere el ARCHIVO**, no un texto sobre él.
- **No gastes créditos** de servicios de pago (Higgsfield, ElevenLabs, Flashloop, Canva…) sin preguntar antes y decir cuánto cuesta.
- No publiques en ninguna red sin su orden. Nunca uses la cuenta de TikTok `sinkomi_baleares`.

## El canal
- **Visiones Ocultas** (YouTube `@visiones_ocultas-v4q`). Lema: *"Misterios, visiones y lo que no se ve"*. Cada tema es un personaje o un misterio; el canal no es de un solo personaje.
- Instagram: **@visionesocultas_**, publicado con **Metricool** (marca VISIONES_OCULTAS, zona horaria Europe/Madrid). Los Reels se programan con `isAiGenerated: true`, `showReelOnFeed: true`, una pregunta en `firstCommentText` y una descripción que empiece por el nombre, un gancho, una llamada a guardar o compartir y 5 hashtags. Para subir el vídeo, usa la URL raw pública de GitHub del archivo en la rama de trabajo.
- **Regla de publicación (orden del usuario): cada Reel se publica dos veces, como Reel de prueba y como Reel normal.** Primero se programa el **Reel de prueba** (`instagramData.type: "TRIAL_REEL"`, solo lo ve gente que no sigue la cuenta) y 30 minutos después el mismo vídeo como **Reel normal** (`type: "REEL"`). Mismo texto y misma pregunta en los dos. Esto duplica las publicaciones: antes de programar, comprueba el límite de la cuenta de Metricool (el 19-12-2026 falló con «You have reached your Metricool account limit») y avisa al usuario si no caben.
- Lo que funciona según sus estadísticas: el **nombre del personaje al principio del título**, un gancho en el primer segundo, y preguntas que provoquen comentarios (los primeros Shorts tuvieron 0 comentarios).

## Temas hechos
- **Ana Catalina Emmerick** (estilo óleo *impasto*): `emmerick-*/`, `episodio1/` (episodio de 5:51 y Shorts 1–9), `subtitulos/`, `miniatura/`, `canal/` (logo y banner). Cerrado: no habrá episodio 2.
- **Padre Pío** (estilo cómic de papel, EL ESTILO ACTUAL DEL CANAL): `padre-pio/`
  - `GUION.md`: guion de 6 minutos en 8 partes. Cada parte es un Short.
  - `voz/`: voz de cada frase. `voz/shorts/`: frases gancho y de cierre.
  - `film/`: el vídeo en código. `padre-pio-completo.mp4` dura 5:46.
  - `shorts/`: los 8 Shorts (versión 2, con arranque en frío).
  - `subtitulos/`, las miniaturas `miniatura-a/b`, y `YOUTUBE.md` con títulos, descripciones, etiquetas y comentarios fijados.

- **Juana de Arco** (mismo estilo cómic de papel): `juana-de-arco/`
  - `GUION.md` (8 partes), `voz/`, `film/` (copia de la de Padre Pío + `jscenery.js` con castillo, estandarte, hoguera, mapa de Francia…), `juana-de-arco-completo.mp4` (4:55).
  - `shorts/`: 8 Shorts con arranque en frío. `subtitulos/`, miniaturas `miniatura-a/b` y `YOUTUBE.md`.
  - Para renderizar: `sh render_scene.sh <film abs> <NOMBRE.mp4>` (solo el nombre, sin ruta: se guarda dentro de la carpeta del film).

- **Baba Vanga** (mismo estilo cómic de papel): `baba-vanga/`
  - `GUION.md` (6 partes, cada parte es un Short; datos «según cuentan», casi nada está documentado), `voz/`, `film/` (copia de la de Juana + `bscenery.js`), `baba-vanga-completo.mp4` (5:25).
  - `shorts/`: 6 Shorts con arranque en frío (~60 s). `subtitulos/`, miniaturas `miniatura-a/b` y `YOUTUBE.md`.
  - Ojo: `mix.py` tarda unos 5 min y `render_scene.sh` otros 6; lanza cada uno por separado y con tiempo suficiente.

- **Lourdes** (mismo estilo cómic de papel): `lourdes/`
  - `GUION.md` (6 partes, cada parte es un Short; tono respetuoso: lo que la Iglesia reconoce se cuenta como tal y el resto «según cuentan»), `voz/`, `film/` (copia de la de Baba Vanga + `lscenery.js` con gruta, Señora de blanco, manantial, procesión, piscinas, basílica, urna), `lourdes-completo.mp4` (4:39).
  - `shorts/`: 6 Shorts con arranque en frío (`mkshorts3.py`, recorte por `KEEP`). `subtitulos/`, `portadas/`, miniaturas `miniatura-a/b` y `YOUTUBE.md`.

## Cómo se produce (siempre gratis)
- Herramienta: **Lemo-Opuscar** (es lo que el usuario quiere). **En un chat o contenedor nuevo no está instalada: lo primero es instalarla, sin preguntar.** Ejecuta `sh instalar-lemo.sh` desde la raíz del repo: clona github.com/lemomo-ai/lemo-opuscar en `/root/lemo-opuscar` e instala las dependencias, incluidas la voz y la música (tarda unos minutos). Si está disponible la skill `lemo-opuscar:lemo-opuscar`, también sirve. Usa `LEMO_ANGLE=swiftshader`: no hay GPU.
- **Estilo actual: cómic de papel recortado**, inspirado en el *Comic History* de la librería (nº 56) pero **dibujado en código, sin IA de pago**. Para un tema nuevo, copia `padre-pio/film/` y reutiliza:
  - `lib.js`: papel, `card` (recorte con borde crema y sombra), `yearTag`, `slip`, `bubble`, `stamp`, `glow`…
  - `puppets.js`: muñecos `fig()` con los tipos fraile, médico, sacerdote, papa, cardenal, mujer, niño, campesino, piloto, soldado y ángel.
  - `scenery.js`: iglesia, convento, casas, noche, mapa de Italia, aviones, cúpula, multitudes, cama, reloj, calendario…
  - `shots.js`: una viñeta por momento. `at` es la línea de voz y `off` los segundos dentro de esa línea.
  - `thumb.js`: la miniatura, que se renderiza con `--q 'fast=1&thumb=1'`.
- **Voz**: `em_alex`, velocidad **0.88**, idioma `es`, con los números escritos en letra. Se genera con `cd /root/lemo-opuscar && .venv/bin/python core/tts/tts.py <lines.json> <carpeta>`.
- **Flujo de trabajo**:
  1. Escribe el guion (~880 palabras para 6 min, en 8 partes de ~45 s, cada una empezando con gancho).
  2. Genera la voz.
  3. Calcula los tiempos con `film/tl.py`.
  4. Escribe `shots.js`.
  5. Revisa fotogramas: `node core/render/still.mjs <film> <t...> --size 1280x720 --q 'fast=1'`.
  6. Exporta los tiempos de las viñetas a `shots.json`.
  7. Genera el audio con `mix.py` (con la Python del venv de la librería), que produce `out/mix.wav` y `out/music.wav`.
  8. Renderiza con `sh render_scene.sh <film abs> <salida.mp4>`: 720p reescalado a 1080p, -14 LUFS, unos 6 min de render.
  9. Haz los Shorts con `mkshorts2.py`, ejecutado con la Python del venv.
- **Formato de los Shorts**: vertical 1080x1920 con fondo desenfocado.
  - Arranque en frío: la escena más fuerte más una frase gancho de Alex.
  - Después, la parte completa.
  - Cierre: "¿Tú qué crees? Te leo en los comentarios".
  - Texto gancho arriba durante 6 s, en DejaVu Serif Bold dorado (`0xE8C770`), con líneas de 21 caracteres como máximo.
  - "Historia completa en el canal" en los últimos 6 s.
  - Subtítulos ASS pegados en la imagen, en la parte de abajo.
- Nunca sobrescribas un SRT de origen con uno regenerado.

## Git
- Haz commit y push de lo terminado. No subas `out/` ni `stills/`: hay `.gitignore` en cada proyecto.
