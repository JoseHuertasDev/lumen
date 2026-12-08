# Cómo colaborar con Lumen

¡Gracias por querer mejorar Lumen! La rama `main` está protegida para cuidar la calidad del proyecto y que cada cambio pase por revisión y validación automática antes de integrarse.

## Flujo de trabajo

1. **Hacé un fork** del repositorio (o creá una rama descriptiva si tenés acceso de escritura):
   ```bash
   git checkout -b feat/mi-mejora
   ```
2. **Corré el proyecto en local** (Node.js 20+):
   ```bash
   npm install
   npm run dev
   ```
3. **Verificá que compile sin errores** antes de subir tus cambios:
   ```bash
   npx tsc --noEmit
   npm run build
   ```
4. **Abrí un Pull Request contra `main`** explicando qué cambia y cómo probarlo.

## Reglas para el merge a `main`

- Todos los cambios entran únicamente por **Pull Request** (no se permiten pushes directos ni force-push a `main`).
- El check de **CI (`build`)** debe pasar en verde.
- Se requiere **aprobación del mantenedor** (`@JoseHuertasDev`) y resolver todos los comentarios de revisión.
- Mantené los PRs chicos y enfocados en un solo tema.

## Seguridad y derechos de autor

- **Nunca subas API keys**, archivos `.env.local` ni credenciales en commits o pruebas.
- **No incluyas textos con derechos de autor** como ejemplos en el repositorio: usá únicamente obras de dominio público o con licencia abierta compatible.
- Al contribuir, aceptás que tu aporte se publique bajo la licencia del proyecto (**PolyForm Noncommercial 1.0.0**, ver [LICENSE](./LICENSE)).
