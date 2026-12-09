# Guía para hostear tu propia instancia de Lumen

Lumen no tiene un único servidor central: está pensado para que **familias, docentes, escuelas, bibliotecas y comunidades** puedan levantar su propia instancia gratis y en pocos minutos.

> **Buena noticia antes de empezar:** Lumen **no necesita base de datos ni cuentas de usuario**. Cada libro adaptado, ilustración y marcador de página se guarda de forma privada en el navegador de quien lee (`IndexedDB` y `localStorage`). Eso hace que hostear Lumen sea súper liviano, barato (o gratis) y muy respetuoso de la privacidad de los chicos.

---

## ¿Qué opción te conviene?

Elegí según tu necesidad y tu experiencia técnica:

| Tu situación | Opción recomendada | Tiempo | Conocimiento técnico | Costo habitual |
| :--- | :--- | :---: | :---: | :---: |
| **Quiero un link funcionando ya mismo** para compartir con familias o alumnos | **[1 clic en la nube](#opción-1-en-la-nube-en-1-clic-vercel-render-o-railway)** (Vercel, Render o Railway) | ~2 min | Ninguno | Gratis (plan free + BYOK) |
| **Quiero correrlo en mi compu o en el servidor del aula** (red local) | **[1 comando en tu equipo](#opción-2-en-tu-computadora-o-servidor-escolar-1-comando)** (`./start.sh` o Docker Compose) | ~2 min | Muy básico (copiar y pegar 1 comando) | Gratis |
| **Somos una escuela o biblioteca** y queremos nuestro propio dominio (`lumen.miescuela.edu`) | **[Fly.io o VPS + Caddy](#opción-3-para-escuelas-y-bibliotecas-con-dominio-propio-flyio-o-vps--caddy)** (HTTPS automático) | ~10 min | Intermedio (terminal básica) | Muy bajo (~$0–$5 USD/mes) |

---

## Seguridad primero: los dos modos de uso

Antes de encender tu servidor, elegí **cómo se va a usar la IA** para adaptar libros nuevos. Esta es la decisión más importante de toda la guía:

| Característica | Modo 1: **100% BYOK** *(Recomendado para casi todos)* | Modo 2: **Clave compartida** *(Solo escuelas/bibliotecas protegidas)* |
| :--- | :--- | :--- |
| **`GEMINI_API_KEY` en el servidor** | **Vacía** (no se configura nada) | Configurada en el servidor |
| **¿Cómo leen los clásicos incluidos?** | Gratis, inmediato y **sin clave** | Gratis, inmediato y sin clave |
| **¿Cómo adaptan libros nuevos?** | Cada docente o familia pega su propia clave gratuita de Google AI Studio en el navegador | Automático para todos los usuarios de la instancia |
| **Riesgo de facturas inesperadas** | **$0 — Imposible** que terceros consuman tu cuota | **Alto** si el sitio queda público sin contraseña ni límites |
| **¿Necesita contraseña o rate limit?** | No (puede ser 100% público sin miedo) | **Sí, obligatorio** (ver [protección mínima](#cómo-proteger-una-instancia-con-clave-compartida)) |

> **Por defecto, todos los archivos de este repositorio (`docker-compose.yml`, `render.yaml`, `railway.json`, `fly.toml` y `./start.sh`) inician Lumen en Modo 1 (100% BYOK seguro).**

---

## Opción 1: En la nube en 1 clic (Vercel, Render o Railway)

Ideal si **no querés instalar nada en tu computadora** y querés obtener una dirección `https://...` lista para compartir en 2 minutos.

### A) Vercel (la más rápida)

1. Hacé clic en el botón:

   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/JoseHuertasDev/lumen)

2. Iniciá sesión con tu cuenta gratuita de GitHub.
3. Elegí un nombre para tu copia (por ejemplo `lumen-escuela-sur`) y hacé clic en **Create / Deploy**.
4. **No agregues `GEMINI_API_KEY`** si querés mantener el modo BYOK 100% seguro.
5. En ~1 minuto Vercel te da tu URL `https://tu-nombre.vercel.app`. ¡Listo!

### B) Render (usando el `render.yaml` incluido)

1. Hacé clic en el botón:

   [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/JoseHuertasDev/lumen)

2. Iniciá sesión con GitHub y confirmá el **Blueprint** (ya viene configurado con el `Dockerfile`, el puerto `3456`, healthcheck en `/api/status` y modo BYOK por defecto).
3. Hacé clic en **Apply**. En ~2–3 minutos tu instancia queda en línea con HTTPS automático.

> *Nota:* en el plan gratuito de Render el servidor entra en reposo tras 15 minutos sin visitas y tarda ~30 segundos en despertar cuando entra la primera persona.

### C) Railway (usando el `railway.json` incluido)

1. Entrá a [railway.com/new](https://railway.com/new) y elegí **Deploy from GitHub repo**.
2. Seleccioná tu fork de `JoseHuertasDev/lumen` (o conectalo desde GitHub).
3. Railway detecta automáticamente `railway.json` y el `Dockerfile` (no hace falta configurar variables para modo BYOK).
4. En **Settings → Networking**, hacé clic en **Generate Domain** para obtener tu enlace `https://...`.

---

## Opción 2: En tu computadora o servidor escolar (1 comando)

Ideal para usar Lumen en casa, proyectarlo en el aula o compartirlo en el Wi-Fi interno de una escuela o biblioteca.

### Paso 1: Descargá Lumen

Si tenés Git, abrí una terminal y pegá:

```bash
git clone https://github.com/JoseHuertasDev/lumen.git
cd lumen
```

*(¿No sabés qué es Git? En la página del repositorio en GitHub hacé clic en el botón verde **Code → Download ZIP**, descomprimí la carpeta y abrí una terminal dentro de ella.)*

### Paso 2: Encendé Lumen con el asistente automático (`./start.sh`)

```bash
./start.sh
```

**¿Qué hace `./start.sh`?**
- Detecta automáticamente si tenés **Docker** (recomendado) o **Node.js 20+**.
- Si tenés ambos, te deja elegir cuál preferís.
- Si falta algo, te explica exactamente qué instalar con enlaces directos.
- Al terminar te muestra la dirección para abrir en tu navegador: **`http://localhost:3456`**.

### Alternativa directa con Docker Compose

Si ya usás Docker y preferís correr el comando directamente:

```bash
# Encender Lumen en segundo plano (la primera vez construye la imagen en 1-2 min)
docker compose up -d --build
```

Luego abrí **`http://localhost:3456`** en tu navegador.

**Comandos útiles del día a día:**

```bash
# Ver si todo está andando bien (registros en vivo)
docker compose logs -f

# Apagar Lumen
docker compose down

# También podés usar los atajos de npm:
npm run docker:up
npm run docker:logs
npm run docker:down
```

> **¿Querés que otras compus de la misma red Wi-Fi escolar entren a Lumen?**
> Buscá la IP local de la computadora donde corre Lumen (por ejemplo `192.168.1.50`) y desde cualquier tablet o notebook de la misma red abrí `http://192.168.1.50:3456`.

---

## Opción 3: Para escuelas y bibliotecas con dominio propio (Fly.io o VPS + Caddy)

### A) Fly.io (usando el `fly.toml` incluido)

Fly.io ofrece máquinas livianas con HTTPS automático y regiones en Latinoamérica (`gru` São Paulo, `scl` Santiago, `bog` Bogotá, etc.).

1. Instalá el CLI de Fly siguiendo [fly.io/docs/flyctl/install](https://fly.io/docs/flyctl/install/) e iniciá sesión:

   ```bash
   fly auth login
   ```

2. Desde la carpeta de Lumen, creá y desplegá la app usando la configuración ya incluida (`fly.toml`):

   ```bash
   fly launch --copy-config
   ```

   - Cuando te pregunte el nombre de la app, elegí uno único (ej. `lumen-biblioteca-norte`).
   - Elegí la región más cercana a tu comunidad.
   - No hace falta agregar bases de datos ni secretos para modo BYOK.

3. Para futuras actualizaciones, solo corré:

   ```bash
   fly deploy
   ```

### B) VPS propio (Ubuntu/Debian) + Docker + Caddy (HTTPS automático)

Si tu escuela, universidad o biblioteca ya tiene un servidor Linux con un dominio (por ejemplo `lumen.miescuela.edu.ar`), **Caddy** te da certificados HTTPS automáticos de Let's Encrypt en 4 líneas de configuración.

1. **Apuntá el DNS** de `lumen.miescuela.edu.ar` (registro `A`) a la IP de tu servidor.
2. **Levantá Lumen** en el servidor escuchando solo en local (`127.0.0.1`) para que todo el tráfico pase por Caddy:

   ```bash
   git clone https://github.com/JoseHuertasDev/lumen.git
   cd lumen
   docker compose up -d --build
   ```

   *(Opcional pero recomendado en VPS: en `docker-compose.yml` podés cambiar `"${LUMEN_PORT:-3456}:3456"` por `"127.0.0.1:3456:3456"` para que el puerto 3456 no quede expuesto directo a internet.)*

3. **Instalalo y configurá Caddy** (`/etc/caddy/Caddyfile`):

   ```caddyfile
   # Modo 100% BYOK (abierto a toda la comunidad, sin clave en el servidor)
   lumen.miescuela.edu.ar {
       reverse_proxy 127.0.0.1:3456
   }
   ```

4. Recargá Caddy (`sudo systemctl reload caddy`) y abrí `https://lumen.miescuela.edu.ar`. Caddy gestiona y renueva el candado HTTPS automáticamente.

---

## Cómo proteger una instancia con clave compartida

Si tu escuela o biblioteca decide configurar una `GEMINI_API_KEY` propia en el servidor para que alumnos y docentes no necesiten crear cuentas individuales de Google AI Studio, **tenés que proteger la instancia antes de publicarla**.

Sin protección, cualquier bot o persona en internet podría usar tu endpoint `/api/adapt` o `/api/illustrate` y agotar tu cuota o generar cargos en tu cuenta de Google Cloud.

Aplicá estas **3 capas mínimas de seguridad**:

### 1. Restringir el acceso (elegí una)

#### Opción A — Contraseña simple con Caddy (`basic_auth`)

Generá un hash seguro de contraseña:

```bash
caddy hash-password --plaintext 'ElegiUnaClaveLarga2026!'
```

Y agregalo en tu `/etc/caddy/Caddyfile`:

```caddyfile
lumen.miescuela.edu.ar {
    basic_auth {
        # Usuario "docentes" + el hash generado arriba
        docentes $2a$14$REEMPLAZA_CON_EL_HASH_DE_CADDY
    }
    reverse_proxy 127.0.0.1:3456
}
```

#### Opción B — Contraseña + Rate Limiting con Nginx (`auth_basic` + `limit_req`)

Creá el archivo de usuarios (necesitás `apache2-utils`):

```bash
sudo htpasswd -c /etc/nginx/.lumen_htpasswd docentes
```

Y configurá tu bloque de Nginx (incluye **autenticación** + **límite de peticiones** en `/api/adapt` y `/api/illustrate`):

```nginx
# Definir zonas de rate limiting (en el bloque http {} de nginx.conf)
limit_req_zone $binary_remote_addr zone=lumen_adapt:10m rate=4r/m;
limit_req_zone $binary_remote_addr zone=lumen_illustrate:10m rate=12r/m;

server {
    listen 443 ssl http2;
    server_name lumen.miescuela.edu.ar;

    # Certificados SSL (por ejemplo con Certbot)
    ssl_certificate     /etc/letsencrypt/live/lumen.miescuela.edu.ar/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/lumen.miescuela.edu.ar/privkey.pem;

    # Acceso restringido con usuario y contraseña
    auth_basic "Acceso exclusivo comunidad educativa";
    auth_basic_user_file /etc/nginx/.lumen_htpasswd;

    # Permitir subir PDFs/EPUBs de libros (hasta 25 MB)
    client_max_body_size 25m;

    # Rate limit estricto en los endpoints que consumen IA
    location = /api/adapt {
        limit_req zone=lumen_adapt burst=2 nodelay;
        limit_req_status 429;
        proxy_pass http://127.0.0.1:3456;
        proxy_read_timeout 180s;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location = /api/illustrate {
        limit_req zone=lumen_illustrate burst=6 nodelay;
        limit_req_status 429;
        proxy_pass http://127.0.0.1:3456;
        proxy_read_timeout 120s;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        proxy_pass http://127.0.0.1:3456;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### Opción C — Cloudflare Access (sin tocar servidores, gratis hasta 50 usuarios)

Ideal si desplegaste en **Vercel, Render, Railway o Fly.io** con tu propio dominio gestionado por Cloudflare:

1. En **Cloudflare Zero Trust → Access → Applications**, creá una aplicación **Self-hosted** para `lumen.miescuela.edu.ar`.
2. En **Policy**, permití solo correos con tu dominio institucional (ej. `Emails ending in @miescuela.edu.ar`) o una lista de correos de docentes.
3. En **Security → WAF → Rate limiting rules**, agregá una regla para `URI Path` en `/api/adapt` y `/api/illustrate` (por ejemplo: máximo 10 solicitudes cada 1 minuto por IP).

### 2. Activar la clave solo cuando la protección ya está lista

Con Docker Compose, creá un archivo `.env` local (nunca lo subas a Git) junto a `docker-compose.yml`:

```bash
GEMINI_API_KEY=tu_clave_de_google_ai_studio
```

Y reiniciá el contenedor:

```bash
docker compose up -d
```

### 3. Poner un tope de gasto y cuota en Google AI Studio / Google Cloud

1. Entrá a [Google AI Studio → API Keys](https://aistudio.google.com/apikey) y verificá si estás usando el **nivel gratuito** (que no cobra, solo limita peticiones por minuto) o una cuenta con facturación activa.
2. Si vinculaste una cuenta de facturación en [Google Cloud Console → Billing → Budgets & alerts](https://console.cloud.google.com/billing/budgets):
   - Creá un **presupuesto mensual bajo** (por ejemplo $5 o $10 USD) con alertas por correo al 50%, 80% y 100%.
   - En **APIs & Services → Generative Language API → Quotas**, ajustá el límite de solicitudes por minuto/día al tamaño real de tu escuela.

---

## Cómo confirmar que tu instancia está sana y en modo BYOK seguro

Abrí en tu navegador (o desde la terminal con `curl`) el endpoint de estado:

```bash
curl http://localhost:3456/api/status
```

Vas a ver una respuesta JSON como esta:

```json
{
  "status": "ok",
  "mode": "byok",
  "hasServerKey": false,
  "hasAgyCli": false,
  "agyPath": null
}
```

- `"status": "ok"` confirma que Lumen está vivo y listo para recibir visitas.
- `"mode": "byok"` y `"hasServerKey": false` confirman que **no hay ninguna API key cargada en el servidor** (100% seguro contra gastos inesperados).

---

## Preguntas frecuentes y solución de problemas

### 1. "El puerto 3456 ya está ocupado" (`port is already allocated` / `EADDRINUSE`)
Algún otro programa en tu compu ya está usando el puerto `3456`. Podés elegir cualquier otro puerto libre (por ejemplo `8080`) sin editar ningún archivo:

```bash
# Con el asistente automático:
LUMEN_PORT=8080 ./start.sh

# O con Docker Compose:
LUMEN_PORT=8080 docker compose up -d --build
```

Luego abrí `http://localhost:8080`.

### 2. "¿Cómo actualizo mi instancia a una versión nueva de Lumen?"
- **Si usás Vercel / Render / Railway conectado a tu fork:** sincronizá tu fork en GitHub (botón *Sync fork*) y la plataforma despliega la versión nueva automáticamente.
- **Si usás Docker Compose:**

  ```bash
  git pull
  docker compose up -d --build
  ```

- **Si usás Fly.io:**

  ```bash
  git pull
  fly deploy
  ```

### 3. "¿Dónde se guardan los libros adaptados de mis alumnos? ¿Se pierden si reinicio el servidor?"
No se pierden. Todo se guarda **en el navegador de cada dispositivo** (`IndexedDB` y `localStorage`), nunca en el servidor. Podés reiniciar o actualizar el contenedor de Lumen cuando quieras sin afectar los libros guardados de nadie.

### 4. "¿Se puede usar Lumen sin ninguna API key?"
¡Sí! Apenas levantás Lumen, cualquier persona puede abrir y leer de inmediato el clásico científico incluido (*El viaje del Beagle* de Charles Darwin en 3 niveles de edad, con ilustraciones, glosario, lectura en voz alta y preguntas curiosas) sin configurar ninguna clave. La API key solo hace falta cuando alguien quiere adaptar capítulos nuevos.

### 5. "¿Por qué no aparece Antigravity CLI (`agy`) en Docker o en la nube?"
Es totalmente normal. `agy` es una herramienta local que solo existe en computadoras donde la instalaste y autenticaste manualmente. En servidores Docker o en la nube, Lumen detecta automáticamente que no está `agy` y selecciona **Gemini API (BYOK)** sin mostrar errores.

### 6. "Error al subir un PDF grande detrás de Nginx o proxy"
Por defecto Nginx limita el tamaño de subida a 1 MB. Agregá `client_max_body_size 25m;` dentro de tu bloque `server {}` (como en el ejemplo de arriba) y recargá Nginx.

---

## Licencia y comunidad

Lumen está licenciado bajo **[PolyForm Noncommercial 1.0.0](../LICENSE)** (ver también [NOTICE](../NOTICE)):

- **Uso libre y gratuito** para familias, docentes, estudiantes, escuelas, bibliotecas, universidades y organizaciones sin fines de lucro. Podés hostear tu propia instancia comunitaria y compartirla libremente manteniendo la atribución de autoría y licencia.
- **Uso comercial** (por ejemplo vender suscripciones, cobrar acceso o integrarlo en un producto comercial) requiere autorización expresa del autor.

¿Levantaste una instancia comunitaria abierta o escolar y querés compartirla? Abrí un Pull Request para sumarla a la sección **Instancias comunitarias** del [README](../README.md).
