# App de Android (Google Play)

Envoltorio (TWA) de https://pautaposible.es/app/?vista=app, generado con Bubblewrap. Identificador: `es.pautaposible.app`. La web se actualiza sola: solo hay que subir otra versión a Google Play si cambia el icono, el nombre o el nivel de Android exigido.

- Compilar: `ANDROID_HOME=… gradle bundleRelease` (Java 17 o 21). Sube `versionCode` y `versionName` en `app/build.gradle` en cada versión.
- Firmar: `jarsigner` con la clave de subida (alias `subida`). **La clave y la contraseña no están en este repositorio, que es público, ni deben estarlo nunca.**
- `web/.well-known/assetlinks.json` necesita la huella de la firma de Google Play además de la de subida.
