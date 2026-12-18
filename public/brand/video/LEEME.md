# El VSL

Lo que usa la home (`src/funnel/index.html`):

- `vsl-v3.mp4` (desde el 17 dic 2026): es el v2 con la misma voz y la misma duración (1:55). Cambia solo la
  empresa de ejemplo (0:27–0:53), que ahora se ve en Irradia, el CRM: el chat, la propuesta, el paso al asesor,
  la agenda y la ficha de la visita. 1920×1080, H.264 a ~1,6 Mbps, AAC, `-movflags +faststart`.
  Subtítulos incrustados.
- `vsl-v3-portada.jpg`: la portada, 1280×720, igual a la del v2.
- `vsl-v2.mp4` y `vsl-v2-portada.jpg` (10–17 dic): «¿Te dejaron en visto?», con la demo vieja. Se quedan
  para volver a ponerlo si hace falta: basta con
  `sed -i '' 's|/brand/video/vsl-v3|/brand/video/vsl-v2|g' src/funnel/index.html`. Hay una copia en el
  repo Rells, en `out/respaldo-vsl-v2/`.
- `vsl-v1.mp4` y `vsl-v1-portada.jpg` — el primero (8 oct, 2:11). Ya no se usan; se quedan para
  quien tenga la página vieja en caché.

El máster está en el repo Rells: `out/vsl3-master.mp4` (composición `Vsl3`, cómo se arma en
`reels/vsl-edicion.md`). La versión web sale de ahí:

```bash
npx remotion ffmpeg -i out/vsl3-master.mp4 -c:v libx264 -preset slow -crf 25 -maxrate 2800k -bufsize 5600k \
  -pix_fmt yuv420p -profile:v high -level 4.1 -g 60 -c:a aac -b:a 128k -ar 48000 \
  -movflags +faststart out/web/vsl-v3.mp4
```

**Para cambiar el vídeo, nombre nuevo** (`vsl-v4.mp4`, `vsl-v4-portada.jpg`) y se cambian las
rutas en el HTML. `vercel.json` cachea `/brand/` un año como inmutable: con el mismo nombre,
quien ya lo cargó seguiría viendo el viejo.
