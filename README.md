# Lumen

**Iluminando la ciencia para mentes curiosas.**

Lumen es una aplicación web interactiva pensada para acercar la lectura científica a niños y jóvenes en Latinoamérica y el mundo: toma capítulos de libros de divulgación científica para adultos (PDF, EPUB, TXT o texto pegado) y los adapta en **libros ilustrados interactivos por franja de edad** (**5–7**, **8–10** y **11–13 años**), con glosario tocable, lectura en voz alta y preguntas curiosas.

## Qué incluye

- **Clásico científico listo para leer (sin API key)**: incluye el **Capítulo 1 de *El viaje del Beagle* de Charles Darwin (1839, dominio público)** adaptado en 3 niveles de edad (5–7, 8–10 y 11–13 años) con 5 ilustraciones propias, glosario interactivo y preguntas curiosas.
- **Lector tipo libro ilustrado**:
  - Formato de libro abierto con cambio de edad directo desde la barra superior.
  - Palabras científicas resaltadas dentro del relato: al tocarlas se abre su definición simple con ejemplo, más un panel de glosario completo.
  - Cajitas **“¿Sabías qué?”**, lectura en voz alta en español (`speechSynthesis`), trivia de **Preguntas curiosas**, disparador **Para charlar en familia** y versión imprimible / PDF.
  - **Marcador automático de página**: recuerda en qué página quedaste en cada capítulo.
- **Estudio de adaptación por capítulos**:
  - Subí archivos **PDF, EPUB, TXT o Markdown** (con detección automática de capítulos) o pegá el texto directamente (hasta 120.000 caracteres por capítulo).
  - Elegí edad objetivo, extensión (**Resumen ágil** de 5–6 págs. o **Adaptación completa** de 8–12 págs.), estilo narrativo y estilo de ilustraciones.
- **Dos motores de IA (BYOK — cada usuario usa su propia cuenta/clave)**:
  - **Gemini API Key**: usá tu propia clave de [Google AI Studio](https://aistudio.google.com/apikey) en el navegador o vía `.env.local`.
  - **Antigravity CLI (`agy`)**: si lo corrés en tu computadora local con `agy` instalado y autenticado, podés adaptar capítulos y generar ilustraciones sin API key.
- **Privacidad local**: tus libros adaptados, ilustraciones y progreso se guardan únicamente en tu navegador (`IndexedDB` y `localStorage`).

## Desplegar tu propia instancia (1 clic o Docker)

Lumen no tiene una única instancia oficial centralizada: está diseñado para que **familias, docentes, escuelas y bibliotecas** puedan hostear su propia copia gratis en pocos minutos, sin base de datos y en **modo seguro BYOK** por defecto (el servidor no lleva API key, así nunca genera facturas inesperadas).

### En la nube en 1 clic (sin instalar nada)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/JoseHuertasDev/lumen)
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/JoseHuertasDev/lumen)

*(Dejá `GEMINI_API_KEY` vacía para modo 100% BYOK: los clásicos incluidos se leen gratis sin clave y cada persona pega su propia clave en el navegador solo si quiere adaptar libros nuevos.)*

### En tu computadora o servidor escolar (1 comando)

- **Asistente automático** (detecta Docker o Node.js 20+ por vos):

  ```bash
  ./start.sh
  ```

- **Directo con Docker Compose** (producción lista en **http://localhost:3456**):

  ```bash
  docker compose up -d --build
  ```

También incluimos configuración lista para **Railway** (`railway.json`) y **Fly.io** (`fly.toml`).

👉 **Guía completa paso a paso** (incluye tabla para elegir opción, VPS con Caddy + HTTPS automático y protección con contraseña + rate limiting para escuelas): **[`docs/SELF_HOSTING.md`](./docs/SELF_HOSTING.md)**.

## Cómo correrlo en local (modo desarrollo)

La forma más fácil es correr `./start.sh`. Si preferís hacerlo manualmente con Node.js 20+:

```bash
npm install
npm run dev
```

Abrí **http://localhost:3456**.

### Configurar motor de IA

- **Con tu propia Gemini API Key (BYOK — recomendado)**: hacé clic en el botón de motor arriba a la derecha y pegá tu clave gratuita de [Google AI Studio](https://aistudio.google.com/apikey), o copiá `.env.local.example` a `.env.local`:

```bash
cp .env.local.example .env.local
# Editá .env.local y agregá tu GEMINI_API_KEY=... (opcional)
```

- **Con Antigravity CLI (`agy`) en local**: si tenés `agy` instalado en tu máquina, la app lo detecta automáticamente.

> **Nota sobre seguridad**: nunca subas tu `.env.local` ni expongas una `GEMINI_API_KEY` compartida en un deploy público sin autenticación, rate limiting y tope de presupuesto (ver [guía de seguridad en `docs/SELF_HOSTING.md`](./docs/SELF_HOSTING.md#cómo-proteger-una-instancia-con-clave-compartida)).

## Instancias comunitarias

¿Tu escuela, biblioteca, club de ciencia o comunidad hostea una instancia pública y no comercial de Lumen (bajo la licencia **PolyForm Noncommercial 1.0.0**)? ¡Sumala abriendo un Pull Request para que más chicos, familias y docentes puedan descubrirla!

| Instancia | URL | Comunidad / Organización | Modo | Región |
| :--- | :--- | :--- | :---: | :--- |
| *(Sé la primera comunidad en sumar tu instancia vía PR)* | — | — | BYOK | — |

## Derechos sobre los textos que cargues

El ejemplo incluido en el repositorio (*El viaje del Beagle*, Charles Darwin, 1839) pertenece al **dominio público**. La licencia de Lumen cubre únicamente el código de la aplicación, no libros de terceros: si adaptás libros con derechos de autor vigentes, hacelo únicamente para uso personal/privado sobre ejemplares que poseas legalmente o utilizá obras de dominio público / licencias abiertas.

## Licencia

Required Notice: Copyright (c) 2026 José Luis Huertas — Lumen

Este software está licenciado bajo la **PolyForm Noncommercial License 1.0.0** — ver [LICENSE](./LICENSE) y [NOTICE](./NOTICE).

- **Gratis para educación y uso no comercial**: familias, docentes, estudiantes, bibliotecas, escuelas e instituciones educativas públicas y organizaciones sin fines de lucro pueden usarlo, adaptarlo y compartirlo libremente manteniendo la atribución.
- **Uso comercial**: cualquier explotación comercial requiere autorización o licencia comercial del autor.
