# El VSL

Lo que usa la home (`src/funnel/index.html`):

- `vsl-v2.mp4` (desde el 10 dic 2026) — «¿Te dejaron en visto?»: la cotización en visto, el
  seguimiento, la demo y «sin mensualidad hasta 3 visitas». 1920×1080, H.264 a ~1,5 Mbps, AAC,
  `-movflags +faststart` (empieza a sonar sin descargarlo entero). Subtítulos incrustados. 1:55.
- `vsl-v2-portada.jpg` — la portada, 1280×720, con «¿Te dejaron en visto?». Es lo único que se
  descarga hasta el play. El botón de play de la página cae sobre la pared, a la izquierda.
- `vsl-v1.mp4` y `vsl-v1-portada.jpg` — el primero (8 oct, 2:11). Ya no se usan; se quedan para
  quien tenga la página vieja en caché.

El máster está en el repo Rells: `out/vsl2-master.mp4` (composición `Vsl2`, cómo se arma en
`reels/vsl-edicion.md`). La versión web sale de ahí:

```bash
npx remotion ffmpeg -i out/vsl2-master.mp4 -c:v libx264 -preset slow -crf 25 -maxrate 2800k -bufsize 5600k \
  -pix_fmt yuv420p -profile:v high -level 4.1 -g 60 -c:a aac -b:a 128k -ar 48000 \
  -movflags +faststart out/web/vsl-v2.mp4
```

**Para cambiar el vídeo, nombre nuevo** (`vsl-v3.mp4`, `vsl-v3-portada.jpg`) y se cambian las
rutas en el HTML. `vercel.json` cachea `/brand/` un año como inmutable: con el mismo nombre,
quien ya lo cargó seguiría viendo el viejo.
