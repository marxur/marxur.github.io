# IA en vídeo

La portada prioriza vídeos largos en castellano de Jon Hernández, Xavier Mitjana, Dot CSV, midudev, Brais Moure y Nate Gentile. Completa la selección con fuentes oficiales. El canal propio se conserva en el archivo. No se descargan ni se vuelven a publicar: se insertan mediante el reproductor oficial de YouTube al pulsar. Se mantienen atribución, título original, fecha y enlace al original. Una inclusión no equivale a verificar las afirmaciones del vídeo.

Ejecutar diariamente, desde la última revisión del repositorio:

`node tools/maintenance/refresh-youtube.mjs`

El script consulta feeds Atom oficiales gratuitos y comprueba el oEmbed de cada candidato. No necesita clave ni suscripción. `tools/editorial/youtube-sources.json` limita canales, antigüedad y número por canal; prioriza castellano y limita la presencia de cada fuente. Descarta promociones detectables y temas ajenos. El filtro por título es orientativo: el editor debe revisar el resultado y descartar piezas inadecuadas antes de publicar.

El script actualiza `videos.json` y solo la sección `en60` de `index.html`. Las selecciones sustituidas quedan en `videos.json.archive`. Si no hay candidatos verificables conserva la selección publicada, registra el fallo y devuelve código 2. La evidencia de la consulta se guarda en `tools/maintenance/drafts/youtube-AAAA-MM-DD/refresh-review.json`.

Los creadores pueden retirar un vídeo o desactivar su inserción. No usar fechas de comprobación como fechas de publicación. Comprobar reproducción en la web y conservar un enlace a YouTube. Al terminar el resto de la edición, volver a ejecutar `node tools/render-youtube.mjs` si otro generador hubiera modificado la sección.

La revisión forma parte de la tarea local existente de las 21:45 (Madrid); necesita el ordenador disponible y Codex abierto. No se ha contratado un servicio ni creado otra tarea duplicada.
