# Calendario de contenido · @pautaposible

> **MINIPELÍCULAS (Iván, 05/12/2026) · manda sobre la norma del relanzamiento de abajo en lo que choque.** «No quiero reels aburridos; no me importa que sean menos a la semana, pero sí mucho más dinámicos, vistosos y que funcionen. Temas que ayuden, eduquen y conciencien, no lecciones sueltas, siempre con información verificada.» Basado en lo que más seguidores y me gusta ha dado (ver «Plan de minipelículas» en `calendario.md`).
> - **Semana (desde el 7/12):** 2 minipelículas, **miércoles 18:00 y sábado 11:00** (el sábado es el hueco que más ha dado: 392 de alcance). **Cinco Colores cada 15 días pasa al lunes 18:00** (14/12, 28/12, 11/1…). Nada más: ni series, ni recetas sueltas, ni recortes de YouTube salvo que haya capítulo nuevo. Máximo 3 publicaciones por semana; cupo de Metricool igual (18 al mes).
> - **Qué es una minipelícula:** 30-45 s, vertical 1080×1920, con historia: (1) gancho en el primer segundo con imagen que ya se mueve y una frase que señala a alguien concreto («Si tú eres de los que…»); (2) lo que pasa dentro del cuerpo, contado con los personajes de los órganos y escenas que cambian cada 2-3 s (zoom, cortes, partículas, contadores, antes/después); (3) un dato verificado que sorprende; (4) un solo gesto que se puede hacer hoy; (5) «Mándaselo a quien…». Música/efectos suaves bajo la voz, subtítulos grandes palabra a palabra.
> - **Temas:** campañas de 4 semanas que conciencian sobre un problema del nicho (azúcar, hígado, tripa, peso), no lecciones sueltas. Cada película tiene a quién mandarla.
> - **Información verificada, obligatorio:** cada dato del guion con su fuente en `guion.md` (OMS, EFSA, AESAN, SEEN/SED, guías clínicas o revisiones; nada de blogs ni influencers). Si un dato no tiene fuente sólida, se quita. Nada de prometer resultados.
> - **Cara y voz de Iván:** cuando haya créditos de ElevenLabs, gancho y cierre con su cara (HeyGen, encuadre abierto) y su voz clonada, como el Nutri-Score (el que más retuvo, 52 %); el resto con su voz o la de «santa».
> - **Cómo se hacen:** dirección visual con los estilos de lemo-opuscar (sus `STYLE.md` y `DIRECTOR.md`, leídos de una copia en el scratchpad) y montaje con nuestras plantillas (`reels/_plantilla/render-iban.mjs`, `youtube/_plantilla` en vertical; Playwright + ffmpeg). En la nube no se puede ejecutar su instalador (lo bloquea el modo automático), así que no se usa su `setup.sh`. **Nunca copies los documentos de lemo-opuscar a este repo** (son CC BY-NC y el repo es público); las películas que salen son nuestras. Iván también lo tiene en su PC y puede pedir películas allí: el resultado se guarda en `reels/AAAA-MM-DD-tema/`.
> - Sigue la revisión antes de publicar (vídeo de principio a fin, capturas, texto, REEL, `isAiGenerated`, colaboradora).

> **RELANZAMIENTO (Iván, 30/10/2026) · OBJETIVO PRINCIPAL: MÁS ME GUSTA Y MÁS SEGUIDORES.** Manda sobre todo lo demás de este archivo, de `calendario.md` y de los prompts de las tareas automáticas (salvo la voz «santa» y la revisión antes de publicar, que siguen):
> - **Cupo de Metricool (plan gratis, Iván no quiere pagar):** publica 20 posts al mes y se reinicia el día 1; si se pasa, falla con «You have reached your Metricool account limit» (del 24 al 30/10 no salió nada por esto). **Máximo 4 publicaciones por semana y 18 al mes.** Antes de programar, cuenta con `getScheduledPosts` las del mes. **YouTube también se publica por Metricool (canal conectado) y gasta cupo:** en noviembre van 2 de YouTube el 1/11 (cap. 1 410848121 y su Short 410848126) + 17 de Instagram = 19; el cap. 2 (13/11) llega a 20, así que el sábado 28/11 no lleva recorte. Vídeos largos de YouTube: `youtube/NN-tema/video.mp4` (comprimido, <100 MB) y `miniatura.jpg`. Las historias de Instagram, a mano.
> - **Semana:** lunes 18:00 reel (serie de suplementos hasta el 16/11; después «Tus órganos hablan»); miércoles 18:00 (serie de salsas hasta el 25/11; después carrusel-guía animado publicado como reel); viernes 18:00 reel vertical de los órganos («¿Qué pasa en tu cuerpo si…?» o «Señales de que…»); sábado 11:00 recorte de un capítulo de YouTube, salvo **cada 15 días, que el sábado 11:00 va un anuncio de Cinco Colores** (juego familiar gratis de la web, pautaposible.es/cinco-colores/; pedido de Iván del 16/11): reel con narrador, enfoque educativo sobre los hábitos de los más pequeños, que se usa con las recetas de la web y que con cuenta calcula la ración de cada uno; un ángulo distinto cada vez (propuestas en `reels/2026-11-28-cinco-colores/`). Fechas: 28/11 (programado, 430173362), 12/12, 26/12, 9/1…; esos sábados no llevan recorte. **Martes y jueves no se publica:** la tarea de martes y jueves termina sin hacer nada. La tarea del domingo prepara y programa las 4 de la semana.
> - **Nicho:** tripa, azúcar, hígado y peso (lo que venden los ebooks: diabetes tipo 2, obesidad, SII, SIBO, malabsorción). Nada de temas genéricos muy contados (pan, agua, fruta de noche…).
> - **Reels de los órganos:** plantilla `youtube/_plantilla` con `"vertical": true` en el guion (ver `youtube/README.md`; ejemplo `reels/2026-11-06-caminar-tras-comer/guion.json`). 25-40 s. El personaje habla desde el primer segundo, gancho fijo arriba en forma de pregunta corta, sin portada de título.
> - **Que se envíe:** cada guion responde a «¿a quién se lo mandarías?» y termina con «Mándaselo a quien…». Si no hay a quién, no se publica.
> - **Texto de la publicación:** primera línea con las palabras que la gente busca, 3-4 líneas, «mándaselo a…» o una pregunta fácil, 5 hashtags. **Sin la frase fija «👉 Más recetas y la app…» ni la diapositiva final de la web y la app** (sustituye la norma del 03/10); enlace solo si lleva a un ebook o guía del mismo tema.
> - **Medir cada domingo:** vistas que pasan de 3 s (meta 60 %), envíos por cada 100 de alcance (meta más de 1) y seguidores nuevos. Lo que no funcione en 2 semanas se cambia.
> - Plan y razones: doc «Relanzar Instagram y estrenar YouTube» (https://claude.ai/artifact/P9msr4GjfHd1sL3xr2usSn).

> **NORMA PRIORITARIA (Iván, 11/10/2026) · también para las tareas automáticas.** Manda sobre cualquier instrucción de una tarea automática o de su prompt que diga lo contrario:
> - **Todas las publicaciones van con el narrador sintético (voz «santa», Kokoro)**, salvo que Iván diga lo contrario. Ya no se pide a Iván que grabe notas de voz: no le pidas grabar en avisos, notificaciones ni informes.
> - **Reels (martes y jueves):** si no hay una nota de voz de Iván que él haya pedido usar, NO hagas la versión sin voz: haz el reel con narrador siguiendo `.claude/skills/programar-reel/SKILL.md` (`posts/_plantilla/narrar.py` + `reels/_plantilla/render-voz.mjs` → `reel-voz.mp4`). Si ya hay un reel con voz o con narrador programado para hoy, no hagas nada. La versión muda, solo si el narrador falla.
> - **Carruseles:** animados, con narrador y subtítulos (`posts/_plantilla/render-animado.mjs`; ver la norma en `calendario.md`). **Se publican como REEL con `animado/reel.mp4`, nunca como carrusel de vídeos** (12/10: Instagram no pasa solas las diapositivas y la primera se repite en bucle).
> - En Metricool, todo lo que lleva narrador va con `isAiGenerated: true`.
> - **Revisión antes de publicar (Iván, 12/10/2026), obligatoria:** antes de programar o cambiar algo en Metricool, comprueba que (1) el formato es el correcto: lo que lleva narrador va como REEL con un único vídeo; (2) el vídeo final se ve y se oye de principio a fin: duración esperada, audio presente y sin bucles ni silencios largos, y capturas de varios momentos (inicio, mitad y cierre) donde cambie la imagen y los subtítulos se lean; (3) el texto, la hora, la portada, la colaboradora e `isAiGenerated` son los correctos; (4) después de programar, `getScheduledPosts` devuelve lo esperado (tipo REEL, un solo vídeo). Si algo falla, no lo programes: avisa a Iván.
> - Los textos de voz se siguen escribiendo en `voz/GUIONES.md` (los lee el narrador). Si reescribes ese archivo, conserva esta nota al principio.


## NORMA PERMANENTE · Llevar a la web y a la app (decisión de Iván, 03/10/2026)
Esta norma tiene prioridad sobre cualquier otra instrucción sobre el cierre de las publicaciones.
Objetivo: no divulgar por divulgar. Cada pieza debe llevar a la gente a pautaposible.es para que se haga usuaria, conozca la marca e interactúe con ella.

CARRUSELES
- Llevan 6-8 diapositivas: el contenido + una ÚLTIMA diapositiva fija sobre la web y la app.
- La penúltima diapositiva cierra el tema con su botón a la URL concreta (recetas o aprende).
- **Formato (12/10/2026): lo que lleva narrador se publica como REEL, no como carrusel.** Instagram no pasa solas las diapositivas de un carrusel de vídeos: el 12/10 el de legumbres se quedó en la primera diapositiva repitiendo una frase en bucle e Iván tuvo que borrarlo. Tras `render-animado.mjs` (que ya llama a `reel-vertical.mjs`), programa `animado/reel.mp4` (1080×1920, todas las diapositivas seguidas) como Instagram REEL con `animado/portada-reel.png` de portada. Nunca programes los `0N.mp4` sueltos como carrusel.
- **Estilo (decisión de Iván, 11/10/2026):** los carruseles educativos (Mito o realidad, Hábito práctico) dejan de ser solo texto: tienen que ser más visuales, dinámicos y con mucha animación, siempre con el estilo de Pauta Posible (colores, Manrope, ilustraciones propias). Se hacen como carrusel de vídeos cortos con `posts/_plantilla/render-animado.mjs`: dibujos que entran y se mueven, números que cuentan, textos que aparecen palabra a palabra y una barra de progreso; la última diapositiva fija sigue siendo la imagen estática. Las recetas mantienen el formato actual. Iván aprobó el estilo el 11/10 y pidió además **subtítulos y un narrador con voz sintética que suene humana** (sin grabar él): `narrar.py` (Kokoro, sherpa-onnx); se marca como contenido generado con IA al programarlo. Voz elegida el 11/10: **«santa»** (Kokoro, voz 3 de las muestras). Ese mismo día pidió ponerlo **en todas las publicaciones**: también las recetas van animadas, con narrador y subtítulos (conversor automático `desdeCarrusel` de `animados.mjs`, que anima cualquier carrusel de `carruseles.mjs`).
- Última diapositiva (fondo Forest #2E6F57): titular tipo «¿Quieres ir un paso más allá?»; tres filas con icono: «Recetas fáciles con cantidades para ti», «Organiza tus comidas y tu pauta», «App gratuita: cocina con lo que tienes en casa» (con una cápsula «Gratis por ahora»); botón cápsula grande «pautaposible.es»; debajo «Enlace en la bio»; y el retrato de Iván (assets/ivan.png) en círculo Mint con «Iván · Pauta Posible — Nutrición práctica, sin miedo ni culpa». Sin el título «nutricionista» y sin prometer resultados de salud ni de peso.
- El texto de cada publicación termina siempre con: «👉 Más recetas y la app gratuita para cocinar con lo que tienes en casa en pautaposible.es (enlace en la bio)» y después los hashtags.

REELS
- **Voz (decisión de Iván, 11/10/2026):** todos los reels van con el narrador sintético (voz «santa», Kokoro), salvo que Iván diga lo contrario. Ya no se espera su nota de voz; si manda una y pide usarla, se usa. Se marcan como contenido de IA (`isAiGenerated: true`).
- Los textos de voz duran 60-75 palabras y su ÚLTIMA frase invita siempre a la web y a la app, por ejemplo: «Si quieres más recetas fáciles o cocinar con lo que tienes en casa, entra en pautaposible.es: la app es gratis.»
- El cierre del vídeo dura 3 segundos: «Recetas y app gratuita para cocinar con lo que tienes en casa», botón «pautaposible.es» y «Enlace en la bio», con el retrato de Iván.
- El texto de la publicación del reel termina con la misma frase de la web y la app que los carruseles.
- **Tema propio (decisión de Iván, 12/10/2026):** «no quiero dos publicaciones iguales». Un reel nunca repite el tema de un carrusel (ni de la misma semana ni de otra); se elige del banco de temas o uno nuevo.

QUÉ FUNCIONA (datos de Metricool del 18/10/2026; Iván pide «el mayor número de me gustas posible»)
- Lo que más alcance y me gusta da: **una pregunta que desmonta un mito o quita culpa**, respuesta práctica en 2-3 pasos y cierre «guárdalo y envíaselo a quien…». Mejores reels: «Deja la báscula: monta tu plato a ojo» (138 de alcance, 8 me gusta), «Tu vida, no la de un influencer» (117, 8), «¿Cenar hidratos engorda?» (90, 11 y el único guardado), «¿2 litros de agua?» (66). Las recetas y las listas llegan a menos (merluza 27, lista de la compra 14).
- **Gancho:** el primer texto en pantalla y la primera línea del texto de la publicación son siempre una pregunta corta (también en recetas: «¿Sabes cuánto azúcar lleva…?»). Tono «sin miedo ni culpa».
- **Recetas:** como mucho una por semana y con gancho de pregunta o de mito.
- **Sábado 18:00:** reel extra con el tono que más me gusta recibe (culpa, dietas, redes), desde el 24/10.
- **Me gusta y comentarios:** cada texto acaba con una pregunta fácil de contestar (sí/no o elegir entre dos) antes de la frase de la web.
- Cifras: solo con fuente citada en el guion; nunca datos inventados ni «resultados» de clientes.
- Descartado (18/10): ElevenLabs y Orshot (de pago y la voz «santa» es gratis y ya aprobada), y la palabra clave por mensaje directo (necesita responder a mano o una herramienta de pago).

MÉTRICAS
- En el informe semanal, incluye además los clics al perfil o al enlace de la bio, si Metricool los da, para ver si la gente llega a la web.

Página de copias: https://claude.ai/artifact/L6QSvLFHDUMP6s1tJX28WD (actualizarla cada semana pasando esta url)

Autorización para publicar y programar: **vigente** (Iván autoriza publicar y programar sin confirmación. Si la retira, anotarlo aquí.)

## Historial

| Fecha de publicación | Pilar / formato | Tema | Hora programada (Madrid) | Carpeta | Id de Metricool |
|---|---|---|---|---|---|
| 2026-09-28 (lun) | Mito o realidad | ¿Los hidratos por la noche engordan? | 10:00 | posts/2026-09-28-hidratos-noche | 383165533 |
| 2026-09-29 (mar) | Mito o realidad (aprobado) | ¿Comer huevo sube el colesterol? | 10:00 | posts/2026-09-29-huevo-colesterol | 383165551 |
| 2026-09-29 (mar) | Reel con voz · Mito o realidad | ¿Cenar hidratos engorda? | 18:00 | reels/2026-09-29-hidratos-cena (reel-voz.mp4) | 384113603 (antes 383200668, 383170539) · colaboradora: ibangutierrezetxaniz |
| 2026-09-30 (mié) | Receta sencilla | Crema de calabaza en 30 minutos | 10:00 | posts/2026-09-30-crema-calabaza | 383165563 |
| 2026-10-01 (jue) | Receta sencilla (aprobado) | Lentejas con verduras en 25 minutos | 10:00 | posts/2026-10-01-lentejas-verduras | 383165578 |
| 2026-10-01 (jue) | Reel con voz · Hábito práctico | Monta tu plato sin báscula | 18:00 | reels/2026-10-01-plato-sin-bascula (reel-voz.mp4) | 385726316 (antes 383200709, 383170554) · colaboradora: ibangutierrezetxaniz |
| 2026-10-02 (vie) | Hábito práctico | Monta tu plato sin pesar nada (método del plato) | 10:00 | posts/2026-10-02-metodo-plato | 383165617 |
| 2026-10-03 (sáb) | Hábito práctico (aprobado) | Lee una etiqueta en 3 pasos | 10:00 | posts/2026-10-03-leer-etiqueta | 383165658 |
| 2026-10-05 (lun) | Mito o realidad | ¿Las verduras congeladas son «peores»? | 10:00 | posts/2026-10-05-verduras-congeladas | 387663166 · colaboradora: ibangutierrezetxaniz |
| 2026-10-06 (mar) | Reel sin voz · Mito o realidad (no llegó nota de voz) | ¿La fruta de postre fermenta? | 18:00 | reels/2026-10-06-fruta-postre (reel.mp4) | 389311432 · colaboradora: ibangutierrezetxaniz |
| 2026-10-07 (mié) | Receta sencilla | Garbanzos con espinacas en 15 minutos | 10:00 | posts/2026-10-07-garbanzos-espinacas | 387663187 · colaboradora: ibangutierrezetxaniz |
| 2026-10-08 (jue) | Reel sin voz · Hábito práctico (no llegó nota de voz) | 3 meriendas en 2 minutos | 18:00 | reels/2026-10-08-meriendas (reel.mp4) | 391047175 · colaboradora: ibangutierrezetxaniz |
| 2026-10-09 (vie) | Hábito práctico | Tu táper equilibrado en 4 pasos | 10:00 | posts/2026-10-09-taper-equilibrado | 387663199 · colaboradora: ibangutierrezetxaniz |
| 2026-10-10 (sáb) | Reel con voz · Hábito práctico (fuera del calendario, Iván pidió publicarlo ya) | Tu vida, no la de un influencer (la muñeca rusa) | 18:30 | reels/2026-10-10-munecas-rusas (reel-voz.mp4) | 392827236 · colaboradora: ibangutierrezetxaniz |
| 2026-10-12 (lun) | Mito o realidad | ¿Las legumbres de bote son peores que las secas? | 10:00 | posts/2026-10-12-legumbres-bote | 393114739 · **borrado por Iván el 12/10**: salió como carrusel de vídeos y se quedó en la primera diapositiva repitiendo una frase (antes 392552812, estático) · animado con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-13 (mar) | Reel con narrador · Mito o realidad | ¿Hay que beber 2 litros de agua al día? (sustituye el 12/10 al de legumbres de bote, que repetía el carrusel del lunes) | 18:00 | reels/2026-10-13-agua-2-litros (reel-voz.mp4) | 393679420 (antes 392559960, legumbres de bote con la voz de Iván) · etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-14 (mié) | Receta sencilla | Merluza al horno con patata y verduras en una bandeja | 10:00 | posts/2026-10-14-merluza-bandeja | 393940366 (reel con todas las diapositivas seguidas, 12/10; antes 393118634, carrusel de vídeos) (antes 392552824, estático) · animado con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-15 (jue) | Reel con voz · Hábito práctico | 3 desayunos en 3 minutos | 18:00 | reels/2026-10-15-desayunos (reel-voz.mp4) | 392576485 (antes 392568483, sin voz) · colaboradora: ibangutierrezetxaniz |
| 2026-10-16 (vie) | Hábito práctico | Tu lista de la compra básica para la semana | 10:00 | posts/2026-10-16-lista-compra | 393940467 (reel con todas las diapositivas seguidas, 12/10; antes 393118651, carrusel de vídeos) (antes 392552832, estático) · animado con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-17 (sáb) | Reel especial · Lanzamiento de la app | La app gratuita de Pauta Posible: cámara con IA, Mi plato, recetas con tus cantidades, gratis y sin anuncios | 18:00 | reels/2026-10-17-lanzamiento-app/reel-voz.mp4 | 397084088 · reel con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-19 (lun) | Mito o realidad · Serie suplementos 1/4 | ¿Necesitas suplementos o te han convencido de que los necesitas? | 10:00 | posts/2026-10-19-suplementos | 394062221 (reel con todas las diapositivas seguidas, 12/10; antes 393679028, carrusel de vídeos) · animado con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-20 (mar) | Reel con narrador · Mito o realidad | ¿El pan engorda? | 18:00 | reels/2026-10-20-el-pan/reel-voz.mp4 | 400938509 · reel con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-22 (jue) | Reel con narrador · Hábito práctico | Más verdura sin darte cuenta | 18:00 | reels/2026-10-22-mas-verdura/reel-voz.mp4 | 402992141 · reel con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-21 (mié) | Receta sencilla · Serie salsas caseras 1/6 | Ketchup casero sin azúcar de mesa | 10:00 | posts/2026-10-21-ketchup-casero | 398948804 (texto con gancho de pregunta, 18/10; antes 393940752, reel con todas las diapositivas seguidas, 12/10; antes 393679081, carrusel de vídeos) · animado con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-23 (vie) | Hábito práctico | Batch cooking en 1 hora | 10:00 | posts/2026-10-23-batch-cooking | 393940779 (reel con todas las diapositivas seguidas, 12/10; antes 393118676, carrusel de vídeos) (antes 392569546, estático) · animado con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-24 (sáb) | Reel con narrador · Sin culpa (reel extra del sábado) | ¿Pasarte un día lo arruina todo? | 18:00 | reels/2026-10-24-un-dia-no-arruina/reel-voz.mp4 | 400121244 · reel con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-26 (lun) | Mito o realidad · Serie suplementos 2/4 | ¿Una pastilla puede sustituir a un buen plato? (lo que comes le gana al bote) | 10:00 | posts/2026-10-26-suplementos-2 | 405510303 · reel con todas las diapositivas seguidas (animado/reel.mp4), narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-27 (mar) | Reel con voz (narrador «santa») · Mito o realidad | ¿La fruta por la noche engorda? | 18:00 | reels/2026-10-27-fruta-noche/reel-voz.mp4 | 407693561 · reel con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-28 (mié) | Receta sencilla · Serie salsas caseras 2/6 | Mayonesa casera segura | 10:00 | posts/2026-10-28-mayonesa-casera | 405511492 · reel con todas las diapositivas seguidas (animado/reel.mp4), narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-29 (jue) | Reel con voz (narrador «santa») · Hábito práctico | 4 raciones de legumbre a la semana, sin complicarte | 18:00 | reels/2026-10-29-legumbre-4-semana/reel-voz.mp4 | 409945537 · reel con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-30 (vie) | Hábito práctico | ¿Comes fuera y no sabes qué pedir? 4 trucos para el menú del día | 10:00 | posts/2026-10-30-menu-del-dia | 405512928 · reel con todas las diapositivas seguidas (animado/reel.mp4), narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-10-31 (sáb) | Reel extra con narrador · Sin culpa | ¿Tienes que ganarte la comida? | 18:00 | (por hacer: la tarea de martes y jueves no cubre el sábado) | pendiente · guion en voz/GUIONES.md |
| 2026-11-09 (lun) | Reel (carrusel animado) · Serie suplementos 3/4 | ¿Si una vitamina es buena, más es mejor? (vitaminas A, D, E y K) | 18:00 | posts/2026-11-09-suplementos-3 (animado/reel.mp4, 94 s) | 420553397 · narrador, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-11-11 (mié) | Reel (carrusel animado) · Serie salsas 3/6 | Alioli de yogur (sin huevo crudo, menos aceite) | 18:00 | posts/2026-11-11-alioli-yogur (animado/reel.mp4, 75 s) | 420553432 · narrador, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-11-13 (vie) | Reel de los órganos | ¿Qué hace tu hígado con un refresco al día? | 18:00 | reels/2026-11-13-refresco-higado (reel-voz.mp4, 36,5 s) | 420553461 · voces Kokoro, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-11-14 (sáb) | Recorte de YouTube (cap. 1, 2.º recorte) | ¿Se puede frenar la diabetes tipo 2? | 11:00 | reels/2026-11-14-frenar-diabetes (reel.mp4, 41 s) | 420553501 · etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-11-16 (lun) | Mito o realidad (movido del 19/10 por las series, decisión de Iván del 12/10) | ¿El azúcar moreno es mejor que el blanco? | 10:00 | posts/2026-10-19-azucar-moreno | 393940824 (reel con todas las diapositivas seguidas, 12/10; antes 393675755, carrusel de vídeos) (antes 393114051) · animado con narrador y subtítulos, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-11-16 (lun) | Reel (carrusel animado) · Serie suplementos 4/4 | Quemagrasas, colágeno y proteína en polvo: ¿funcionan? | 18:00 | posts/2026-11-16-suplementos-4 (animado/reel.mp4) | 428681046 · narrador, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-11-18 (mié) | Reel (carrusel animado) · Serie salsas 4/6 | Salsa barbacoa casera, sin bote y en 15 minutos | 18:00 | posts/2026-11-18-salsa-barbacoa (animado/reel.mp4) | 428681081 · narrador, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-11-20 (vie) | Reel de los órganos | ¿Zumo de naranja o naranja entera? | 18:00 | reels/2026-11-20-zumo-naranja (reel-voz.mp4, 30,2 s) | 428681129 · etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-11-21 (sáb) | Recorte de YouTube (cap. 1, 3.er recorte) | ¿Por qué se agota el páncreas? | 11:00 | reels/2026-11-21-pancreas-agotado | 428681177 · etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-11-23 (lun) | Reel de los órganos («Tus órganos hablan») | ¿Dormir poco te sube el azúcar? | 18:00 | reels/2026-11-23-dormir-poco (reel-voz.mp4, 31,3 s) | 437351883 · voces Kokoro, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-02 (mié) | Reel de los órganos (sustituye al arroz salteado, que no sale: el miércoles pasa al nicho) | ¿Importa el orden en que comes? | 18:00 | reels/2026-12-02-orden-plato (reel-voz.mp4, 30,6 s) | 446184736 (misma publicación que el arroz salteado 393940881, actualizada el 29/11) · voces Kokoro, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-04 (vie) | Reel de los órganos | ¿Tu hígado y las cañas del finde? | 18:00 | reels/2026-12-04-higado-canas (reel-voz.mp4, 31,3 s) | 446184785 · voces Kokoro, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-05 (sáb) | Recorte de YouTube (cap. 1, 4.º recorte) | ¿Qué pasa en tu cuerpo después de comer? | 11:00 | reels/2026-12-05-cuerpo-sano-comer (reel.mp4, 34,7 s) | 446184823 · etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-09 (mié) | Minipelícula 1 · campaña «El azúcar que no ves» 1/4 | Un año de un refresco al día, dentro de tu cuerpo | 18:00 | reels/2026-12-09-refresco-un-ano (pelicula.mp4, 44,6 s, 13 planos) | 456157038 · REEL, narrador y voces Kokoro, música sintetizada, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-12 (sáb) | Minipelícula 2 · campaña «El azúcar que no ves» 2/4 | La prediabetes no duele | 11:00 | reels/2026-12-12-prediabetes-no-duele (pelicula.mp4, 40,3 s, 11 planos) | 456157071 · REEL, narrador y voces Kokoro, música sintetizada, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-14 (lun) | Cinco Colores (anuncio 2, ahora en lunes) | El juego de la nevera: imprímelo y que lo marquen ellos | 18:00 | reels/2026-12-14-cinco-colores-nevera (pelicula.mp4, 39,7 s, 12 planos con capturas en un móvil) | 465990666 · REEL, narrador «santa», música sintetizada, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-16 (mié) | Minipelícula 3 · campaña «El azúcar que no ves» 3/4 | Una racha de comidas de Navidad y tu hígado | 18:00 | reels/2026-12-16-navidad-higado (pelicula.mp4, 42,0 s, 10 planos) | 465990702 · REEL, narrador y voz Kokoro del hígado, música sintetizada, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-19 (sáb) | Minipelícula 4 · campaña «El azúcar que no ves» 4/4 | El azúcar escondido en lo sano (lo «light» y la etiqueta) | 11:00 | reels/2026-12-19-azucar-escondido (pelicula.mp4, 36,6 s, 9 planos) | 465990760 · REEL, narrador y voces Kokoro, música sintetizada, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-23 (mié) | Minipelícula 5 · campaña «Hígado graso» 1/4 | Tu hígado no duele (3 de cada 10 adultos; enzimas normales no lo descartan) | 18:00 | reels/2026-12-23-higado-no-duele (pelicula.mp4, 39,4 s, 9 planos) | 476737353 (antes 476737202 como TRIAL_REEL: Metricool quitó la colaboradora y se pasó a REEL) · REEL, narrador y voz Kokoro del hígado, música sintetizada, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-26 (sáb) | Minipelícula 6 · campaña «Hígado graso» 2/4 | Tu café y tu hígado (UK Biobank: 21 % menos enfermedad del hígado; ojo con el azúcar) | 11:00 | reels/2026-12-26-cafe-higado (pelicula.mp4, 41,3 s, 8 planos) | 476737424 · REEL, narrador y voz Kokoro del hígado, música sintetizada, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-28 (lun) | Cinco Colores (anuncio 3) | ¿Cuánto es una ración para un niño? (su palma; 5 al día igual que los mayores) | 18:00 | reels/2026-12-28-cinco-colores-racion (pelicula.mp4, 34,5 s, 9 planos con capturas en un móvil) | 487865226 · REEL, narrador «santa», música sintetizada, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2026-12-30 (mié) | Minipelícula 7 · campaña «Hígado graso» 3/4 | Un mes sin alcohol y tu cuerpo (Mehta 2018: −26 % resistencia a la insulina) | 18:00 | reels/2026-12-30-mes-sin-alcohol (pelicula.mp4, 44,0 s, 9 planos) | 487865283 · REEL, narrador y voz Kokoro del hígado, música sintetizada, etiqueta de IA · colaboradora: ibangutierrezetxaniz |
| 2027-01-02 (sáb) | Minipelícula 8 · campaña «Hígado graso» 4/4 | Hígado graso y diabetes tipo 2 (55 %, en Europa 68 %; gesto: pedir el FIB-4) | 11:00 | reels/2027-01-02-higado-diabetes (pelicula.mp4, 42,7 s, 8 planos) | 487865339 · REEL, narrador y voces Kokoro del hígado y el páncreas, música sintetizada, etiqueta de IA · colaboradora: ibangutierrezetxaniz |

Reels de la semana: reel con voz (voz real de Iván, subtítulos palabra a palabra e ilustraciones propias), guiones en voz/GUIONES.md. Sustituyen a los reels automáticos sin voz en las mismas publicaciones de Metricool (ver tabla); los reel.mp4 sin voz se conservan como respaldo.

## Métricas · semana del 28 sep (consultadas el 04/10/2026)
- Carruseles: alcance 4-16 personas cada uno (mejor: «Monta tu plato sin pesar nada», 16 de alcance y 38 visualizaciones). Casi sin guardados ni compartidos.
- Reels con voz: «Monta tu plato sin báscula» 100 de alcance y 181 reproducciones (13 s de media); «¿Cenar hidratos engorda?» 46 de alcance, 80 reproducciones y 1 comentario.
- Seguidores: de 6 a 9 (+3). Clics al enlace de la bio: Metricool no da datos todavía.
- Cambio: los reels llegan a 6-10 veces más gente, así que se mantienen los ganchos de mito y lo práctico y cotidiano (plato, táper, meriendas). Más ideas concretas para guardar en los carruseles.

## Métricas · semana del 5 oct (consultadas el 10/10/2026)
- Carruseles: «¿Las verduras congeladas son peores?» 22 de alcance y 59 visualizaciones; «Garbanzos con espinacas» 20 de alcance y 57 visualizaciones (los dos, más que cualquier carrusel de la semana anterior). «Tu táper equilibrado» (viernes) aún sin datos (segunda consulta el 10/10 a las 7:40, todo a 0: Metricool no ha actualizado; va en el informe de la semana del 12). Sin me gusta, guardados ni compartidos.
- Reels sin voz: «3 meriendas en 2 minutos» 33 de alcance, 48 reproducciones, 5,5 s de media y 2 me gusta; «¿La fruta de postre fermenta?» 30 de alcance, 34 reproducciones y 6,7 s de media.
- Seguidores: de 29 (lunes) a 33 (jueves), +4. Alcance de la cuenta: 24-42 personas al día.
- Clics al enlace de la bio: Metricool sigue sin dar datos.
- Lectura: los reels sin voz llegan a menos gente que los de voz de la semana anterior (100 y 46 de alcance) y se ven menos tiempo. Prioridad: conseguir las notas de voz de Iván. Los carruseles mejoran, pero nadie guarda: falta un motivo claro para guardar (lista, chuleta, cantidades).

## Plan · semana del 12 oct
| Fecha | Pilar / formato | Tema | Hora (Madrid) | Estado |
|---|---|---|---|---|
| 2026-10-12 (lun) | Mito o realidad | ¿Las legumbres de bote son peores que las secas? | 10:00 | programado (393114739, animado con narrador) |
| 2026-10-13 (mar) | Reel con narrador · Mito o realidad | ¿Hay que beber 2 litros de agua al día? (sustituye al de legumbres de bote) | 18:00 | programado (393679420) |
| 2026-10-14 (mié) | Receta sencilla | Merluza al horno con patata y verduras en una bandeja | 10:00 | programado (393940366 (reel con todas las diapositivas seguidas, 12/10; antes 393118634, carrusel de vídeos), animado con narrador) |
| 2026-10-15 (jue) | Reel · Hábito práctico | 3 desayunos en 3 minutos | 18:00 | con voz programado (392576485; antes 392568483 sin voz) |
| 2026-10-16 (vie) | Hábito práctico | Lista de la compra básica para la semana (para guardar) | 10:00 | programado (393940467 (reel con todas las diapositivas seguidas, 12/10; antes 393118651, carrusel de vídeos), animado con narrador) |
| 2026-10-17 (sáb) | Reel especial · Lanzamiento de la app | La app gratuita: cámara con IA, Mi plato, recetas con tus cantidades | 18:00 | programado (397084088, reel con narrador) |

## Plan · semana del 19 oct
Los reels tienen tema propio y no repiten ningún carrusel (decisión de Iván, 12/10).
| Fecha | Pilar / formato | Tema | Hora (Madrid) | Estado |
|---|---|---|---|---|
| 2026-10-19 (lun) | Mito o realidad · Serie suplementos 1/4 | ¿Necesitas suplementos o te han convencido de que los necesitas? | 10:00 | programado (394062221 (reel con todas las diapositivas seguidas, 12/10; antes 393679028, carrusel de vídeos), animado con narrador) |
| 2026-10-20 (mar) | Reel con narrador · Mito o realidad | ¿El pan engorda? | 18:00 | programado (400938509, reel con narrador) |
| 2026-10-21 (mié) | Receta sencilla · Serie salsas caseras 1/6 | Ketchup casero sin azúcar de mesa | 10:00 | programado (398948804 (texto con gancho de pregunta, 18/10; antes 393940752, reel con todas las diapositivas seguidas, 12/10; antes 393679081, carrusel de vídeos), animado con narrador) |
| 2026-10-22 (jue) | Reel con narrador · Hábito práctico | Más verdura sin darte cuenta | 18:00 | programado (402992141, reel con narrador) |
| 2026-10-23 (vie) | Hábito práctico | Batch cooking en 1 hora (para guardar) | 10:00 | programado (393940779 (reel con todas las diapositivas seguidas, 12/10; antes 393118676, carrusel de vídeos), animado con narrador) |
| 2026-10-24 (sáb) | Reel con narrador · Sin culpa | ¿Pasarte un día lo arruina todo? | 18:00 | programado (400121244, reel con narrador) |

## Plan · semana del 26 oct
| Fecha | Pilar / formato | Tema | Hora (Madrid) | Estado |
|---|---|---|---|---|
| 2026-10-26 (lun) | Mito o realidad · Serie suplementos 2/4 | ¿Una pastilla puede sustituir a un buen plato? | 10:00 | programado (405510303) |
| 2026-10-27 (mar) | Reel con narrador · Mito o realidad | ¿La fruta por la noche engorda? | 18:00 | programado (407693561, reel con narrador) |
| 2026-10-28 (mié) | Receta sencilla · Serie salsas 2/6 | Mayonesa casera segura | 10:00 | programado (405511492) |
| 2026-10-29 (jue) | Reel con narrador · Hábito práctico | 4 raciones de legumbre a la semana, sin complicarte | 18:00 | programado (409945537, reel con narrador) |
| 2026-10-30 (vie) | Hábito práctico · Sin culpa | ¿Comes fuera y no sabes qué pedir? | 10:00 | programado (405512928) |
| 2026-10-31 (sáb) | Reel extra · Sin culpa | ¿Tienes que ganarte la comida? | 18:00 | guion listo, reel por hacer |

## Plan · semana del 2 nov (relanzamiento, preparado el 30/10/2026)
| Día | Hora | Pieza | Estado |
|---|---|---|---|
| Lun 02/11 | 18:00 | Suplementos 2/4 «¿Una pastilla puede sustituir a un buen plato?» (no salió el 26/10 por el cupo) | reprogramado · 410841609 |
| Mié 04/11 | 18:00 | Mayonesa casera sin sustos (no salió el 28/10 por el cupo) | reprogramado · 410841614 |
| Vie 06/11 | 18:00 | Reel de los órganos «¿Por qué caminar 10 minutos después de comer?» (`reels/2026-11-06-caminar-tras-comer`) | programado · 410841422 |
| Sáb 07/11 | 11:00 | Recorte del cap. 1 de YouTube «¿Qué es la resistencia a la insulina?» (`reels/2026-11-07-resistencia-insulina`) | programado · 410841431 |

**La semana del 2/11 ya tiene sus 4 piezas: la tarea del domingo 1/11 no añade nada, solo informa.** Siguientes: lun 09/11 suplementos 3/4, mié 11/11 alioli, vie 13/11 reel de los órganos sobre la tripa (cap. 2 SII sale el 13/11), sáb 14/11 recorte del cap. 2; lun 16/11 suplementos 4/4 (el azúcar moreno pasa a borrador: 410841624). No salieron por el cupo y no se repiten: reel del 24/10, fruta por la noche (27/10), legumbre (29/10) y comer fuera (30/10).

## Plan · semana del 9 nov (tarea del domingo 08/11)
| Día | Hora | Pieza | Estado |
|---|---|---|---|
| Lun 09/11 | 18:00 | Suplementos 3/4 «¿Si una vitamina es buena, más es mejor?» | programado · 420553397 |
| Mié 11/11 | 18:00 | Salsas 3/6 «¿Alioli sin una taza de aceite?» (alioli de yogur) | programado · 420553432 |
| Vie 13/11 | 18:00 | Órganos «¿Qué hace tu hígado con un refresco al día?» (el de la tripa espera al cap. 2) | programado · 420553461 |
| Sáb 14/11 | 11:00 | Recorte del cap. 1 «¿Se puede frenar la diabetes tipo 2?» (el cap. 2 aún no está hecho) | programado · 420553501 |

Cupo de noviembre en Metricool: 10 de 18 (6 publicadas + 4 de esta semana; aparte, el borrador 410841624). El cap. 2 de YouTube (SII, previsto el 13/11) **no está hecho**: falta dibujar colon, intestino delgado, cerebro y microbiota.

## Plan de minipelículas (05/12/2026, pedido de Iván: «básate en los reels que más seguidores y me gusta tienen»)
**En qué se basa (datos propios de Metricool, oct-nov):**
| Reel | Alcance | Me gusta / guardados / envíos | Más de 3 s |
|---|---|---|---|
| Recorte cap. 1 «¿Qué es la resistencia a la insulina?» (sáb 7/11, 11:00) | 392 | 14 / 15 / 3 | — |
| Órganos «¿Qué hace tu hígado con un refresco al día?» | 251 | 9 / — / 3 (1,2 por 100) | 50 % |
| Órganos «Caminar 10 min después de comer» | 151 | 2 / 3 / 0 | 48 % |
| Órganos «¿Dormir poco te sube el azúcar?» | 141 | 0 / 0 / 0 | 48 % |
| Nutri-Score con la cara y la voz de Iván | 111 | — | **52 %** |
| Series de suplementos y salsas, recetas | 8-54 | 0-3 | 17-33 % |
- Lo que funciona: personajes de los órganos contando qué pasa dentro del cuerpo con un hábito diario reconocible (refresco, paseo), el sábado por la mañana y la cara de Iván (más retención). Lo que se envía es lo que señala a alguien concreto («quien no perdona su refresco»). Lo que no: series largas, recetas y portadas estáticas.
- Fuera de la cuenta: en un análisis de 1.000 publicaciones de 100 grandes cuentas de nutrición, el 81,5 % eran vídeos y la mayoría contenía desinformación (JMIR Formative Research 2026, https://pubmed.ncbi.nlm.nih.gov/43063485/): la información verificada es lo que nos diferencia. En una cuenta médica de Instagram, los vídeos más cortos y de promoción de la salud tuvieron más interacción, y animación o persona real no cambió el resultado (JMIR Med Educ 2026, https://mededu.jmir.org/2026/1/e79124). No hay un ranking público de reels de nutrición en español con cifras: para un estudio de cuentas parecidas (`/ig-viral`) hace falta leer Instagram en el navegador de Iván con él delante.

**Campaña 1 · «El azúcar que no ves» (diciembre).** Temas propuestos, cada uno con fuentes por comprobar antes de guionizar:
1. Un año de un refresco al día, dentro de tu cuerpo (secuela del más enviado). Mándaselo a quien no perdona su refresco.
2. La prediabetes no duele: por qué tanta gente la tiene sin saberlo. Mándaselo a quien hace años que no se mira el azúcar.
3. Qué le pasa a tu hígado en una semana de comidas de Navidad (sin culpa: qué hacer el día después). Mándaselo a quien encadena cenas.
4. El azúcar escondido en lo «sano» (yogures, cereales, zumos): la etiqueta en 10 segundos. Mándaselo a quien compra lo «light».
Después: campañas de hígado graso (enero), tripa/SII y microbiota, y peso sin dietas milagro.

## Plan · semana del 28 dic (tarea del domingo 27/12)
| Día | Hora | Pieza | Estado |
|---|---|---|---|
| Lun 28/12 | 18:00 | Cinco Colores «¿Cuánto es una ración para un niño?» (`reels/2026-12-28-cinco-colores-racion`) | programado · 487865226 |
| Mié 30/12 | 18:00 | Minipelícula «Un mes sin alcohol y tu cuerpo» (`reels/2026-12-30-mes-sin-alcohol`) | programado · 487865283 |
| Sáb 02/01 | 11:00 | Minipelícula «Hígado graso y diabetes tipo 2» (`reels/2027-01-02-higado-diabetes`) | programado · 487865339 |

Cupo: diciembre 12 de 18; enero 1 de 18. Con el sábado 2/1 se cierra la campaña 2 «Hígado graso». Cambios en `pelicula.js`: el calendario de `contador` admite `hasta` (31 días) y `latas: false`, y el plano `gesto` admite `lata` (rótulo de la lata, p. ej. «CERVEZA»). Cinco Colores reutiliza las capturas del 14/12 con `REEL=reels/2026-12-14-cinco-colores-nevera`. Próximas: lun 11/1 Cinco Colores (si Iván quiere seguir); desde el mié 6/1, campaña 3 (tripa: SII y microbiota) o «peso sin dietas milagro» para enero.

## Métricas · semana del 21 dic (consultadas el 27/12/2026)
- «Tu hígado no duele» (mié 23): 134 de alcance, 148 reproducciones, 1 me gusta, 0 envíos; más de 3 s: 44,7 %. «Tu café y tu hígado» (sáb 26, día de Navidad + 1, solo 1 día): 67, 82 reproducciones, 0 me gusta; 31,9 %.
- Cerradas: «El azúcar escondido en lo sano» 132 de alcance, 49,6 %; «Una racha de comidas de Navidad» 137, 37,0 %; Cinco Colores «El juego de la nevera» 25, 18,5 %. Seguidores: **42** (0 ganados y 0 perdidos en la semana). Envíos: 0.
- Lectura: tercera semana seguida con el alcance en 120-140, sin envíos ni seguidores; la retención aguanta (45-50 %) pero no hace crecer la cuenta. Con nuestro motor ya no sale más: hace falta un cambio que solo puede decidir Iván (su cara y su voz en el gancho, el reel de prueba sin colaboradora o dejar Cinco Colores en historias). Esta semana se mantiene el plan y se le pregunta en el aviso.

## Plan · semana del 21 dic (tarea del domingo 20/12)
| Día | Hora | Pieza | Estado |
|---|---|---|---|
| Lun 21/12 | — | — | sin publicación (Cinco Colores va el lunes 28/12) |
| Mié 23/12 | 18:00 | Minipelícula «Tu hígado no duele» (`reels/2026-12-23-higado-no-duele`) | programado · 476737353 |
| Sáb 26/12 | 11:00 | Minipelícula «Tu café y tu hígado» (`reels/2026-12-26-cafe-higado`) | programado · 476737424 |

Cupo de diciembre: 10 de 18. Empieza la campaña 2 «Hígado graso». Cambios: el rótulo del primer plano ya se ve en el fotograma 0 (pendiente de la semana pasada) e iconos nuevos `cafe` y `analitica` en el plano `gesto`. Se probó el reel de prueba (TRIAL_REEL) el miércoles, pero Metricool quita la colaboradora en ese formato (y no lo comparte solo en el perfil), así que se dejó como REEL normal: si Iván quiere probarlo, sería sin colaboradora. Próximas: lun 28/12 Cinco Colores («¿cuánto es una ración para un niño?»); mié 30/12 y sáb 2/1, campaña 2 (3/4 y 4/4), por ejemplo «Qué le pasa al hígado cuando dejas el alcohol en enero» (sin repetir lo de las cañas del 4/12: centrarse en el mes entero) y «Hígado graso y diabetes tipo 2».

## Métricas · semana del 14 dic (consultadas el 20/12/2026)
- «El azúcar escondido en lo sano» (sáb 19, 1 día): 121 de alcance, 141 reproducciones, 0 me gusta; más de 3 s: **53,3 %** (el mejor de la cuenta, por encima del Nutri-Score, 52 %). «Una racha de comidas de Navidad y tu hígado» (mié 16): 133, 150 reproducciones, 0 me gusta; 37,1 %. Cinco Colores «El juego de la nevera» (lun 14): 21, 17,4 %.
- Cerradas: «La prediabetes no duele» 143, 2 me gusta; «Un año de un refresco al día» 135, 2 me gusta, 1 envío. Seguidores: **42** (sin cambios en la semana; 0 ganados y 0 perdidos el 20/12). Envíos: 0.
- Lectura: la retención sube con el gancho de tarjetas y un dato en la portada (53 %), pero el alcance lleva 2 semanas en 120-145 y no llegan seguidores ni envíos. Cinco Colores no funciona en Instagram (21 de alcance): conviene preguntar a Iván si seguir cada 15 días o dejarlo para historias y la web. Cambios: rótulo visible desde el fotograma 0 y temas con un hábito diario muy extendido (café) para que se envíe más. Si el 27/12 sigue igual, hace falta la cara de Iván (créditos) o probar el reel de prueba sin colaboradora.

## Plan · semana del 14 dic (tarea del domingo 13/12)
| Día | Hora | Pieza | Estado |
|---|---|---|---|
| Lun 14/12 | 18:00 | Cinco Colores «El juego de la nevera» (`reels/2026-12-14-cinco-colores-nevera`) | programado · 465990666 |
| Mié 16/12 | 18:00 | Minipelícula «Una racha de comidas de Navidad y tu hígado» (`reels/2026-12-16-navidad-higado`) | programado · 465990702 |
| Sáb 19/12 | 11:00 | Minipelícula «El azúcar escondido en lo sano» (`reels/2026-12-19-azucar-escondido`) | programado · 465990760 |

Cupo de diciembre: 8 de 18. Cinco Colores se hace ya con el motor de minipelículas (plano nuevo `captura`: capturas reales del juego dentro de un móvil, sellos «Gratis», «PDF gratis», «Cuenta gratis»), porque el anuncio 1 en pantalla completa solo retuvo al 19 %. Con el sábado 19 se cierra la campaña 1. Próximas: lun 28/12 Cinco Colores (ángulo: «¿cuánto es una ración para un niño?»); desde el mié 23/12, campaña 2 «Hígado graso» (enero), por ejemplo «Tu hígado no duele: hígado graso, la enfermedad silenciosa» y «Qué le pasa al hígado cuando dejas el alcohol en enero».

## Métricas · semana del 7 dic (consultadas el 13/12/2026)
- Minipelícula «Un año de un refresco al día» (mié 9): **135 de alcance**, 167 reproducciones, 2 me gusta, **1 envío**; más de 3 s: **49,6 %** (los órganos de escenario fijo de la semana anterior: 37-42 %). «La prediabetes no duele» (sáb 12, 1 día): 129, 146 reproducciones, 2 me gusta; 39,5 %.
- Semana anterior cerrada: recorte del sábado 5 «¿Qué pasa en tu cuerpo después de comer?» 178 (el mejor), 4 me gusta, 1 guardado; orden del plato 117; cañas 138 (0 me gusta). Seguidores: **42** (43 el 7/12: −1).
- Lectura: la primera minipelícula retiene más (casi 50 % pasa de 3 s, cerca del mejor, 52 %) y vuelve a tener un envío, pero el alcance no sube (130-135) y no llegan seguidores. Cambios de esta semana: portada con el dato que sorprende (27 %, 30 %) o con el juego en el móvil, en vez del primer fotograma, y Cinco Colores con el mismo motor. Pendiente para la próxima: que el primer fotograma ya lleve el rótulo (ahora entra en 0,3 s y el fotograma 0 sale solo con el fondo). Se mide el 20/12; si en 2 semanas el alcance sigue en 130, probar el reel de prueba (TRIAL_REEL) o la cara de Iván.

## Plan · semana del 7 dic (tarea del domingo 06/12, primera semana de minipelículas)
| Día | Hora | Pieza | Estado |
|---|---|---|---|
| Lun 07/12 | — | — | sin publicación (Cinco Colores va el lunes 14/12) |
| Mié 09/12 | 18:00 | Minipelícula «Un año de un refresco al día, dentro de tu cuerpo» (`reels/2026-12-09-refresco-un-ano`) | programado · 456157038 |
| Sáb 12/12 | 11:00 | Minipelícula «La prediabetes no duele» (`reels/2026-12-12-prediabetes-no-duele`) | programado · 456157071 |

Cupo de diciembre: 5 de 18. Motor nuevo de minipelículas en `youtube/_plantilla` (`pelicula.js` + `musica.py`, ver `youtube/README.md`): planos que cambian cada 2-4 s (contadores, barra de la OMS, medidor de glucosa, antes y después, zoom a los órganos), subtítulos grandes palabra a palabra y música suave sintetizada. Sin cara ni voz clonada de Iván (no hay créditos de ElevenLabs/HeyGen). Próximas de la campaña: «Una semana de comidas de Navidad y tu hígado» (mié 16/12) y «El azúcar escondido en lo sano» (sáb 19/12, cubre el sábado sin recorte).

## Métricas · semana del 30 nov (consultadas el 06/12/2026)
- Órganos «¿Importa el orden en que comes?» (mié 2): **112 de alcance**, 126 reproducciones, 4 me gusta, 0 envíos; más de 3 s: 42 %. «¿Tu hígado y las cañas del finde?» (vie 4): **126**, 146 reproducciones, 0 me gusta, 0 envíos; 39 %. Recorte del sábado 5: aún sin datos.
- Cerradas: «¿Dormir poco…?» 143 (48 %); Cinco Colores 31 (19 %); páncreas 121, 5 me gusta, 3 guardados. Seguidores: **43** (+1 en la semana). Envíos: 0 otra vez.
- Lectura: los órganos con un solo escenario fijo se han estancado en 110-140 de alcance y el 40 % de más de 3 s, sin envíos. Confirma el cambio a minipelículas: gancho que se mueve desde el primer fotograma, un corte cada 2-4 s, un dato que sorprende con su fuente en pantalla y «Mándaselo a…» como plano final. Se medirá el 13/12 con la de Navidad ya preparada.

## Plan · semana del 30 nov (tarea del domingo 29/11)
| Día | Hora | Pieza | Estado |
|---|---|---|---|
| Lun 30/11 | 18:00 | — | **sin publicación: cupo de noviembre lleno** |
| Mié 02/12 | 18:00 | Órganos «¿Importa el orden en que comes?» (`reels/2026-12-02-orden-plato`) | programado · 446184736 (sustituye al arroz salteado) |
| Vie 04/12 | 18:00 | Órganos «¿Tu hígado y las cañas del finde?» (`reels/2026-12-04-higado-canas`) | programado · 446184785 |
| Sáb 05/12 | 11:00 | Recorte del cap. 1 «¿Qué pasa en tu cuerpo después de comer?» (el cap. 2 sigue sin hacer) | programado · 446184823 |

Cupo de diciembre: 3 de 18. El miércoles va en formato de los órganos y no como carrusel-guía: los órganos llegan 5-15 veces más lejos (ver métricas). Ya no quedan recortes nuevos del cap. 1 (los 4 apartados usados): el sábado 19/12 necesita el cap. 2 u otro formato.

## Métricas · semana del 23 nov (consultadas el 29/11/2026)
- Órganos «¿Dormir poco te sube el azúcar?» (lun 23): **141 de alcance**, 175 reproducciones, **0 me gusta y 0 envíos**; más de 3 s: 48 %. Cinco Colores (sáb 28, 1 día): 22 de alcance, 25 %. Recorte del páncreas (sáb 21) cerrado: 119 de alcance, 4 me gusta, 3 guardados, 23 %.
- Semana del 16 cerrada: zumo o naranja 137 (33 %); barbacoa 29; suplementos 4/4, 9. Seguidores: **42** (+2 desde el 22/11). Envíos: 0 en toda la semana (meta más de 1 por cada 100).
- Lectura: los órganos siguen siendo lo único que llega a más de 100 personas, pero nadie los comparte. Cambio: temas más «de mandar a alguien concreto» (el que empieza por el pan, el que solo bebe los findes) y el «mándaselo» también en la pregunta del texto. Ninguna pieza llega al 60 % de más de 3 s: probar el gancho como frase de un personaje que señale a alguien.

## Plan · semana del 23 nov (tarea del domingo 22/11)
| Día | Hora | Pieza | Estado |
|---|---|---|---|
| Lun 23/11 | 18:00 | Órganos «¿Dormir poco te sube el azúcar?» (`reels/2026-11-23-dormir-poco`) | programado · 437351883 |
| Mié 25/11 | 18:00 | (salsa rosa, 5/6) | **no se programa: cupo de noviembre lleno** |
| Vie 27/11 | 18:00 | (órganos) | **no se programa: cupo de noviembre lleno** |
| Sáb 28/11 | 11:00 | Anuncio de Cinco Colores | programado · 430173362 |

**Cupo de noviembre: 18 de 18 (tope de Iván; el límite de Metricool es 20).** Contadas con `getScheduledPosts` el 22/11: 2 de YouTube (1/11), 15 reels/posts de Instagram del 2 al 21/11 (incluye dos que no estaban en el plan: Nutri-Score del 9/11, 421421225, y el carrusel de Cinco Colores del 15/11, 429072157), Cinco Colores del 28/11 y el reel del lunes 23. El borrador 410841624 (azúcar moreno) no cuenta. **El lunes 30/11 tampoco se puede programar** (sigue siendo noviembre); la próxima publicación posible es el martes 1/12. El 2/12 (mié, 10:00) ya hay un reel antiguo programado (arroz salteado, 393940881) con la frase fija de la web que la norma del 30/10 quitó: la tarea del 29/11 debe revisarlo (texto y hora 18:00).

## Métricas · semana del 16 nov (consultadas el 22/11/2026)
- Órganos «¿Zumo o naranja entera?» (vie 20): **119 de alcance**, 138 reproducciones, 0 me gusta; más de 3 s: 33 %. Salsa barbacoa (mié): 23 de alcance, 2 me gusta, 1 guardado. Suplementos 4/4 (lun): **8 de alcance**. Recorte del páncreas (sáb 21): aún sin datos (1 de alcance).
- Semana del 9/11 ya cerrada: órganos «refresco e hígado» **251 de alcance, 9 me gusta, 3 envíos** (1,2 por cada 100: primera vez que se pasa la meta) y 50 % de más de 3 s; recorte «¿frenar la diabetes?» 124; Nutri-Score 111 y 52 %; alioli 33; vitaminas 25.
- Seguidores: 41-42 (+2-3 desde el 8/11). Envíos solo en el reel del hígado.
- Lectura: los órganos siguen llegando 5-15 veces más que las series; las series ya terminan (suplementos acabó y la salsa rosa no entra por el cupo). Desde diciembre, lunes y viernes de órganos y el miércoles un tema del nicho con gancho de pregunta (tipo Nutri-Score, que retuvo el 52 %), no recetas.

## Anuncio de Cinco Colores · sábados alternos 11:00 (Iban, 16/11/2026)
| Fecha | Hora | Pieza | Estado |
|---|---|---|---|
| Sáb 28/11 | 11:00 | Reel con narrador «santa» del juego Cinco Colores (`reels/2026-11-28-cinco-colores/`, rama claude/project-thread-u7xrcl, commit dc76158) | programado · 430173362 |

Va en el hueco del sábado que quedó libre porque el cap. 2 de YouTube no salió: **el 28/11 no lleva recorte.** Con la semana del 23/11 (lun, mié, vie) noviembre queda en 18. Próximos: 12/12, 26/12, 9/1, cada uno con un ángulo distinto.

## Métricas · semana del 2 nov (consultadas el 08/11/2026, primera revisión con las metas nuevas)
- Reel de los órganos «Caminar 10 minutos después de comer» (vie): **151 de alcance**, 166 reproducciones, 2 me gusta, 3 guardados, 0 envíos; vistas de más de 3 s: **48 %** (meta 60 %).
- Mayonesa casera (mié): 54 de alcance, 65 reproducciones, 1 me gusta; más de 3 s: 33 %. Suplementos 2/4 (lun): 36 de alcance, 52 reproducciones; más de 3 s: **17 %**. Recorte del sábado 07/11: aún sin datos.
- Envíos: 0 en todo (meta: más de 1 por cada 100 de alcance). Seguidores: 39, sin cambios (+1 desde el 25/10). Alcance de la cuenta: 148 el viernes, 2-49 los demás días.
- Lectura: el formato de los órganos llega 3-4 veces más lejos y retiene más que los carruseles animados de las series, que arrancan con una portada estática y duran 75-100 s. Cambio: el viernes repite formato de órganos (hígado) y el sábado otro recorte del capítulo. Si las series siguen por debajo del 35 % de vistas de más de 3 s el 15/11, proponer a Iván acortarlas (menos de 45 s) o pasarlas al formato de los órganos cuando terminen (16/11 y 25/11).

- **Actualización 08/11 10:30 (revisión de métricas):** el recorte del sábado «¿Qué es la resistencia a la insulina?» es la mejor publicación de la cuenta: **392 de alcance**, 479 reproducciones, **14 me gusta, 15 guardados y 3 envíos** (0,8 por cada 100; meta más de 1), vistas de más de 3 s 32 %. El de caminar sube a 177 de alcance, 4 me gusta. Seguidores: 39 (+1 en la semana). YouTube: el Short (dCkPTnLUtEU) lleva **195 vistas**; el capítulo largo (bvqeX4krVUw), 4, y salió **sin miniatura** («Could not upload video thumbnail»: el canal tiene que estar verificado por teléfono en youtube.com/verify para subir miniaturas propias; lo hace Iván).
- Lectura: lo que funciona son los personajes de los órganos en vertical (alcance 4-10 veces la media de 41); las series de suplementos y salsas no. En YouTube funcionan los Shorts, no el vídeo largo. Ajuste: cada capítulo de YouTube se acompaña siempre de su Short el mismo día, y el cupo que sobre en noviembre (18 menos lo programado) va a Shorts de YouTube antes que a nada más. Primeros 3 segundos: ninguna llega al 60 %; el gancho tiene que ser la frase del órgano, sin introducción.

## Métricas · semana del 19 oct (consultadas el 25/10/2026)
- Reels con narrador: «Más verdura sin darte cuenta» 39 de alcance y 66 reproducciones; «¿El pan engorda?» 36 y 61; suplementos 1/4 34 y 48 (3 me gusta); ketchup 30 y 52 (2 me gusta y **2 guardados**, lo único guardado de la semana); batch cooking 26 y 31. El reel del sábado 24 aún sin datos.
- La semana del 12 llegó más lejos: «¿2 litros de agua?» 75 de alcance y «3 desayunos en 3 minutos» 71 (4 me gusta). Visionado medio: 8-18 s.
- Seguidores: de 37 a 38 (+1). Alcance de la cuenta: 19-35 personas al día. Clics al enlace de la bio: Metricool sigue sin dar el dato.
- Cambio: portadas siempre con pregunta corta (las tres de esta semana lo son), más motivos para guardar (cantidades y pasos concretos, como el ketchup) y un tema «sin culpa» el viernes (comer fuera), el tono que más me gusta recibe.

## Series de lunes y miércoles (decisión de Iván del 12/10/2026)
Desde el 19/10, los carruseles de los lunes son la **serie de suplementos** y los de los miércoles la **serie de salsas caseras**. Guiones diapositiva a diapositiva en `/mnt/project-files/contenido/series-suplementos-y-salsas.md` (carpeta del proyecto de Claude); las fechas de ese archivo quedan corridas una semana porque la serie empezó el 19/10. Cada pieza va con la plantilla de siempre (animada, con narrador «santa» y subtítulos).
| Fecha | Serie | Pieza | Estado |
|---|---|---|---|
| 2026-10-19 (lun) | Suplementos 1/4 | ¿Necesitas suplementos o te han convencido de que los necesitas? | programado (394062221 (reel con todas las diapositivas seguidas, 12/10; antes 393679028, carrusel de vídeos)) |
| 2026-10-21 (mié) | Salsas 1/6 | Ketchup casero sin azúcar de mesa | programado (398948804 (texto con gancho de pregunta, 18/10; antes 393940752, reel con todas las diapositivas seguidas, 12/10; antes 393679081, carrusel de vídeos)) |
| 2026-10-26 (lun) | Suplementos 2/4 | ¿Una pastilla puede sustituir a un buen plato? (lo que comes le gana al bote) | programado (405510303) |
| 2026-10-28 (mié) | Salsas 2/6 | Mayonesa casera segura | programado (405511492) |
| 2026-11-02 (lun) | Suplementos 3/4 | Más no es mejor: el riesgo de las vitaminas A, D, E y K | por hacer |
| 2026-11-04 (mié) | Salsas 3/6 | Alioli de yogur | por hacer |
| 2026-11-09 (lun) | Suplementos 3/4 (movido por el cupo) | Más no es mejor: vitaminas A, D, E y K | programado (420553397) |
| 2026-11-16 (lun) | Suplementos 4/4 | Proteína, colágeno y quemagrasas: lo que pagas y lo que obtienes | por hacer |
| 2026-11-11 (mié) | Salsas 3/6 (movido por el cupo) | Alioli de yogur | programado (420553432) |
| 2026-11-18 (mié) | Salsas 4/6 | Salsa barbacoa casera | por hacer |
| — | (fuera de la serie) | ¿El azúcar moreno es mejor que el blanco? | borrador en Metricool (410841624), sin fecha |
| 2026-11-25 (mié) | Salsas 5/6 (última por la norma del relanzamiento) | Salsa rosa (cóctel) de yogur | no sale: cupo de noviembre lleno (22/11) |
| — | Salsas 6/6 | Salsa César de yogur | sin hueco (la serie acaba el 25/11) |
| 2026-12-02 (mié) | (fin de la serie) | Arroz salteado con verduras y huevo | no sale: el 29/11 su publicación pasó a «¿Importa el orden en que comes?» (446184736) |

## Temas usados

- Cinco Colores 3: ¿cuánto es una ración para un niño? (NHS: 80 g adulto, la palma del niño; 5 al día, 28/12)
- Minipelícula: un mes sin alcohol (Mehta 2018 BMJ Open: −25,9 % HOMA, menos tensión y peso; OMS 2023: cuanto menos, mejor; gesto: enero sin alcohol, 30/12)
- Minipelícula: hígado graso y diabetes tipo 2 (Younossi 2019: 55,5 %, Europa 68 %; EASL 2024: el ejercicio reduce la grasa sin bajar mucho de peso; gesto: pedir el FIB-4, 02/01)
- Minipelícula: tu hígado no duele (hígado graso en el 30 % de los adultos, Younossi 2023; enzimas normales no lo descartan, EASL 2024; gesto: preguntar al médico por el hígado, 23/12)
- Minipelícula: tu café y tu hígado (UK Biobank, Kennedy 2021: 21 % menos enfermedad crónica del hígado, también descafeinado; EFSA: hasta 400 mg de cafeína/día; gesto: menos azúcar en el café, 26/12)
- Cinco Colores, juego familiar de la web: hábitos de los más pequeños (28/11, anuncio 1)
- Mito: huevo y colesterol
- Mito: hidratos por la noche
- Receta: lentejas con verduras (legumbre de bote)
- Receta: crema de calabaza
- Hábito: leer una etiqueta nutricional
- Hábito: método del plato (½ verdura, ¼ proteína, ¼ hidratos)
- Mito: verduras congeladas frente a frescas
- Receta: garbanzos con espinacas (legumbre de bote)
- Hábito: táper equilibrado y seguridad del táper
- Reel mito: la fruta de postre «fermenta»
- Reel hábito: 3 meriendas sencillas
- Mito: legumbres de bote frente a secas
- Receta: merluza al horno con patata y verduras en bandeja
- Hábito: lista de la compra básica semanal
- Reel mito: legumbres de bote frente a secas (con voz)
- Reel hábito: tu vida, no la de un influencer (muñeca rusa; personalizar y pequeños hábitos frente a las promesas de redes)
- Reel hábito: 3 desayunos en 3 minutos (con voz)
- Mito: azúcar moreno frente a blanco
- Receta: arroz salteado con verduras y huevo
- Hábito: batch cooking en 1 hora
- Reel mito: ¿hay que beber 2 litros de agua al día? (con narrador)
- Serie suplementos 1: ¿los necesitas o te han convencido?
- Serie salsas 1: ketchup casero
- Lanzamiento: la app gratuita (cámara con IA, Mi plato, recetas con tus cantidades) · reel especial 17/10
- Sin culpa: pasarte un día no lo arruina todo (no compensar saltándote comidas)
- Reel mito: ¿el pan engorda? (con narrador; mejor integral)
- Reel hábito: más verdura sin darte cuenta (con narrador; espinacas en la tortilla, rallada en la salsa, congelada, crudités)

- Serie suplementos 2: una pastilla no sustituye al plato (dónde está cada nutriente, vitamina C + hierro)
- Serie salsas 2: mayonesa casera segura (huevo pasteurizado, nevera y 24 horas)
- Hábito: menú del día sin agobios (4 trucos para comer fuera, sin culpa)
- Reel mito: ¿la fruta por la noche engorda? (con narrador; la misma manzana a las 9:00 que a las 21:00)
- Reel hábito: 4 raciones de legumbre a la semana (con narrador, 29/10)
- Sin culpa: ¿tienes que ganarte la comida? (guion sábado 31/10)
- Órganos: caminar 10 minutos después de comer (06/11) · recorte cap. 1: ¿qué es la resistencia a la insulina? (07/11)
- Serie suplementos 3: más no es mejor, vitaminas A, D, E y K (09/11)
- Serie salsas 3: alioli de yogur (11/11)
- Órganos: ¿qué hace tu hígado con un refresco al día? (13/11)
- Recorte cap. 1: ¿se puede frenar la diabetes tipo 2? (14/11)
- Serie suplementos 4: quemagrasas, colágeno y proteína (16/11) · serie salsas 4: barbacoa casera (18/11)
- Órganos: ¿zumo o naranja entera? (20/11) · recorte cap. 1: ¿por qué se agota el páncreas? (21/11)
- Órganos: ¿dormir poco te sube el azúcar? (23/11)
- Órganos: ¿importa el orden en que comes? (verdura y proteína antes que el pan, 02/12) · ¿tu hígado y las cañas del finde? (alcohol e hígado graso, 04/12)
- Recorte cap. 1: ¿qué pasa en tu cuerpo después de comer? (05/12; los 4 apartados del cap. 1 ya usados)
- Minipelícula: un año de un refresco al día (35 g por lata, OMS 25 g, 12,8 kg al año, Malik 2010 +26 % de diabetes; gesto: agua con gas y limón, 09/12)
- Minipelícula: la prediabetes no duele (Di@bet.es: casi la mitad no sabía que tenía diabetes; DPP −58 %; gesto: test FINDRISC, 12/12)
- Cinco Colores 2: el juego de la nevera (imprimir el tablero, aprender qué es una ración; AESAN 5 raciones de fruta y verdura, 14/12)
- Minipelícula: una racha de comidas de Navidad y tu hígado (Sevastianova 2012: +27 % de grasa en el hígado y +2 % de peso en 3 semanas; gesto: el día después, sin saltarse comidas, plato normal y paseo de 15 min, 16/12)
- Minipelícula: el azúcar escondido en lo sano («light» = 30 % menos de algo, Reglamento 1924/2006; nombres del azúcar; OMS: el zumo cuenta; gesto: ≤ 5 g de azúcares por 100 g es poco, 19/12)

## Banco de temas

Mito o realidad
- ¿Hay que quitar el gluten sin ser celíaco? (el pan engorda: reel del 20/10)

Receta sencilla
- Bol de yogur natural con fruta y avena
- Hummus casero con crudités
- Tortilla de calabacín al horno

Hábito práctico
- Cómo organizar las cenas de la semana en 10 minutos
- Comer fuera de casa: la cena del restaurante (sin culpa)
