# Pack «instagram-agent» (13 skills `ig-*`)

Origen: https://github.com/Jakeschincariol/instagram-agent-skill (Jake Schincariol, MIT, commit d03c56b), instalado el 05/12/2026 a petición de Iván. Licencia copiada en cada carpeta.

**Revisión de seguridad (05/12/2026):** los scripts (`hookscore.py`, `beats.py`, `caption.py`, `humanize.py`, `detect.py`, `swipe.py`) solo usan la librería estándar de Python, leen y escriben archivos locales y no hacen ninguna conexión a internet. No piden claves ni contraseñas, no hay caracteres invisibles ni instrucciones ocultas. Ninguna skill publica: solo escriben textos. `ig-viral` sugiere leer cuentas a mano en el navegador o con `yt_dlp` en YouTube; nunca iniciar sesión en Instagram por Iván.

**Cambio respecto al original:** la carpeta de trabajo pasa de `~/.claude/instagram/` a `.claude/instagram/` (dentro del repo, para que no se pierda entre sesiones). Aquí están `voice.md` (perfil de voz de Pauta Posible), y se irán creando `swipe.md` (de `/ig-viral`) y `log.md`.

## Qué manda

`CLAUDE.md`, `calendario.md` y sus normas mandan sobre estas skills. En concreto:
- Voz: narrador «santa» o la voz clonada de Iván según el día; no hace falta «grabar tomas».
- Texto de la publicación: 5 hashtags (no 3) y la estructura del relanzamiento.
- Nicho tripa, azúcar, hígado y peso; sin prometer resultados; citar AESAN/SENC.
- Programar sigue siendo cosa de `/programar-reel` y Metricool, con la revisión antes de publicar.

## Ojo con los scripts

Están calibrados para inglés (listas de palabras, ritmo de 165 palabras por minuto). En español sirven como orientación, no como nota exacta: `hookscore.py` premia números y la segunda persona, y `beats.py --wpm 150` se acerca al narrador. `ig-human` busca muletillas de IA en inglés; para textos en español usa también la skill `humanizar-textos` si está disponible.

## Para qué usar cada una

- `/ig-reel`: ganchos (26 fórmulas en `hooks.json`), guion y tiempos de un reel.
- `/ig-caption`: texto de la publicación y la primera línea antes del «… más».
- `/ig-carousel`, `/ig-story`: carruseles e historias.
- `/ig-viral`: buscar qué reels funcionan en el nicho (una vez al mes).
- `/ig-plan`: plan de la semana (respetando el cupo de Metricool).
- `/ig-audit`: qué ha funcionado, con las métricas del domingo.
- `/ig-profile`: puntuar y mejorar la bio y el perfil.
- `/ig-comment`, `/ig-reply`, `/ig-dm`: comentarios, respuestas y mensajes (Iván los envía a mano).
- `/ig-repurpose`: sacar reels de un capítulo de YouTube.
- `/ig-human`: quitar el tono de IA a un texto.
