#!/usr/bin/env bash
# ==============================================================================
# Lumen — Inicio rápido en 1 comando
# ==============================================================================
# Uso:
#   ./start.sh              Detecta Docker o Node.js 20+ y enciende Lumen
#   ./start.sh --docker     Inicia directamente con Docker Compose
#   ./start.sh --node       Inicia directamente con Node.js local
#   LUMEN_PORT=8080 ./start.sh   Usa otro puerto si el 3456 está ocupado
# ==============================================================================

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

PORT="${LUMEN_PORT:-3456}"
MODE="auto"

print_help() {
  cat <<EOF
Lumen — Iluminando la ciencia para mentes curiosas

Uso:
  ./start.sh                Detecta Docker o Node.js 20+ y abre Lumen automáticamente
  ./start.sh --docker       Fuerza el inicio con Docker Compose (recomendado)
  ./start.sh --node         Fuerza el inicio local con Node.js 20+
  ./start.sh --help         Muestra esta ayuda

Variables opcionales:
  LUMEN_PORT=8080           Cambia el puerto (por defecto: 3456)

Más opciones (1 clic en la nube, escuelas, HTTPS):
  Revisá docs/SELF_HOSTING.md
EOF
}

for arg in "$@"; do
  case "$arg" in
    --docker)
      MODE="docker"
      ;;
    --node)
      MODE="node"
      ;;
    -h|--help)
      print_help
      exit 0
      ;;
    *)
      echo "Opción desconocida: $arg"
      echo "Ejecutá ./start.sh --help para ver las opciones disponibles."
      exit 1
      ;;
  esac
done

echo ""
echo "=========================================================="
echo "  Lumen — Iluminando la ciencia para mentes curiosas"
echo "=========================================================="
echo ""

# --- Comprobar Docker ---
HAS_DOCKER_BIN=0
DOCKER_READY=0
DOCKER_STOPPED=0

if command -v docker >/dev/null 2>&1; then
  HAS_DOCKER_BIN=1
  if docker info >/dev/null 2>&1 && docker compose version >/dev/null 2>&1; then
    DOCKER_READY=1
  else
    DOCKER_STOPPED=1
  fi
fi

# --- Comprobar Node.js 20+ ---
NODE_READY=0
NODE_VERSION_STR=""

if command -v node >/dev/null 2>&1 && command -v npm >/dev/null 2>&1; then
  NODE_VERSION_STR="$(node -v 2>/dev/null || true)"
  NODE_MAJOR="$(echo "$NODE_VERSION_STR" | sed -E 's/^v([0-9]+).*/\1/')"
  if [[ "$NODE_MAJOR" =~ ^[0-9]+$ ]] && [ "$NODE_MAJOR" -ge 20 ]; then
    NODE_READY=1
  fi
fi

start_with_docker() {
  echo "-> Iniciando Lumen con Docker Compose (modo seguro BYOK por defecto)..."
  echo "   La primera vez puede tardar 1-2 minutos mientras prepara la imagen."
  echo ""
  LUMEN_PORT="$PORT" docker compose up -d --build
  echo ""
  echo "=========================================================="
  echo "  ¡Listo! Lumen ya está corriendo."
  echo ""
  echo "  Abrí en tu navegador:"
  echo "    http://localhost:${PORT}"
  echo ""
  echo "  ¿Primer paso?"
  echo "    - El clásico científico incluido se puede leer YA MISMO sin clave."
  echo "    - Para adaptar libros nuevos, hacé clic en 'Motor IA' arriba a la"
  echo "      derecha y pegá tu clave gratuita de Google AI Studio."
  echo ""
  echo "  Comandos útiles:"
  echo "    Ver registros:   docker compose logs -f"
  echo "    Detener Lumen:   docker compose down"
  echo "=========================================================="
  echo ""
}

start_with_node() {
  echo "-> Iniciando Lumen con Node.js (${NODE_VERSION_STR})..."
  if [ ! -d "node_modules" ]; then
    echo "   Instalando dependencias por primera vez (esto tarda ~1 minuto)..."
    npm install
  fi
  echo ""
  echo "=========================================================="
  echo "  Abrí en tu navegador cuando termine de iniciar:"
  echo "    http://localhost:${PORT}"
  echo ""
  echo "  - El clásico científico incluido se lee sin ninguna API key."
  echo "  - Para detener Lumen, presioná Ctrl + C en esta ventana."
  echo "=========================================================="
  echo ""
  if [ "$PORT" = "3456" ]; then
    exec npm run dev
  else
    exec npx next dev --port "$PORT"
  fi
}

print_missing_prereqs() {
  echo "No encontramos Docker en ejecución ni Node.js 20+ en esta computadora."
  echo ""
  if [ "$DOCKER_STOPPED" -eq 1 ]; then
    echo "  * Nota: tenés Docker instalado, pero parece estar cerrado."
    echo "    Abrí Docker Desktop, esperá unos segundos y volvé a correr ./start.sh"
    echo ""
  fi
  if [ -n "$NODE_VERSION_STR" ] && [ "$NODE_READY" -eq 0 ]; then
    echo "  * Nota: encontramos Node.js ${NODE_VERSION_STR}, pero Lumen necesita Node.js 20 o superior."
    echo ""
  fi
  echo "Elegí cualquiera de estas 3 opciones súper simples:"
  echo ""
  echo "  1) Instalar Docker Desktop (recomendado, 1 solo programa):"
  echo "     https://www.docker.com/products/docker-desktop/"
  echo "     Luego ejecutá nuevamente: ./start.sh"
  echo ""
  echo "  2) Instalar Node.js 20 LTS:"
  echo "     https://nodejs.org/"
  echo "     Luego ejecutá nuevamente: ./start.sh"
  echo ""
  echo "  3) ¿Preferís NO instalar nada en tu compu?"
  echo "     Desplegá Lumen gratis en la nube en 1 clic (Vercel o Render)."
  echo "     Mirá el paso a paso en: docs/SELF_HOSTING.md"
  echo ""
  exit 1
}

# --- Selección del modo ---
if [ "$MODE" = "docker" ]; then
  if [ "$DOCKER_READY" -eq 1 ]; then
    start_with_docker
    exit 0
  fi
  echo "Se pidió --docker, pero Docker Compose no está listo."
  if [ "$HAS_DOCKER_BIN" -eq 1 ]; then
    echo "Verificá que Docker Desktop esté abierto y funcionando."
  else
    echo "Descargá Docker Desktop gratis en: https://www.docker.com/products/docker-desktop/"
  fi
  exit 1
fi

if [ "$MODE" = "node" ]; then
  if [ "$NODE_READY" -eq 1 ]; then
    start_with_node
    exit 0
  fi
  echo "Se pidió --node, pero necesitás Node.js 20 o superior."
  if [ -n "$NODE_VERSION_STR" ]; then
    echo "Versión detectada: ${NODE_VERSION_STR}"
  fi
  echo "Descargá Node.js LTS gratis en: https://nodejs.org/"
  exit 1
fi

# Modo automático
if [ "$DOCKER_READY" -eq 1 ] && [ "$NODE_READY" -eq 1 ]; then
  if [ -t 0 ]; then
    echo "Encontramos tanto Docker como Node.js ${NODE_VERSION_STR}."
    echo "Elegí cómo querés iniciar Lumen:"
    echo "  [1] Docker (recomendado — entorno listo para producción)"
    echo "  [2] Node.js local (ideal si estás desarrollando o usando agy)"
    echo ""
    printf "Opción [1]: "
    read -r CHOICE
    case "${CHOICE:-1}" in
      2)
        start_with_node
        ;;
      *)
        start_with_docker
        ;;
    esac
  else
    start_with_docker
  fi
elif [ "$DOCKER_READY" -eq 1 ]; then
  start_with_docker
elif [ "$NODE_READY" -eq 1 ]; then
  if [ "$DOCKER_STOPPED" -eq 1 ]; then
    echo "Nota: Docker está instalado pero parece cerrado; iniciamos con Node.js."
    echo "      (Si preferís Docker, abrí Docker Desktop y ejecutá ./start.sh --docker)"
    echo ""
  fi
  start_with_node
else
  print_missing_prereqs
fi
