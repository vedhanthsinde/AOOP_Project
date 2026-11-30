#!/usr/bin/env bash
# ==============================================================================
# SmartPay All-in-One Startup Script (macOS Apple Silicon)
# ==============================================================================

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

echo "=================================================="
echo "   🚀 Starting SmartPay Digital Wallet Platform"
echo "=================================================="

# 1. Start MySQL on Port 3307
./scripts/start-mysql.sh

# 2. Configure Java Environment
export JAVA_HOME="/opt/homebrew/opt/openjdk"
export PATH="$JAVA_HOME/bin:/opt/homebrew/bin:$PATH"

# Trap Ctrl+C to kill child processes cleanly
cleanup() {
  echo ""
  echo "🛑 Stopping SmartPay services..."
  kill $(jobs -p) 2>/dev/null
  exit 0
}
trap cleanup SIGINT SIGTERM

# 3. Check / Start Spring Boot Backend
if lsof -Pi :8080 -sTCP:LISTEN -t >/dev/null 2>&1; then
  echo "✅ Spring Boot backend is already running on port 8080"
else
  echo "⚙️  Starting Spring Boot backend (port 8080)..."
  (cd backend && mvn spring-boot:run) &
  echo "⏳ Waiting for backend to initialize..."
  while ! curl -s http://localhost:8080/api/health >/dev/null 2>&1; do
    sleep 1
  done
  echo "✅ Backend is up and healthy!"
fi

# 4. Check / Start Frontend
if lsof -Pi :5173 -sTCP:LISTEN -t >/dev/null 2>&1; then
  echo "✅ Frontend is already running on port 5173"
  echo "👉 Open your browser at: http://localhost:5173"
else
  echo "🌐 Starting React Frontend on http://localhost:5173..."
  cd frontend && npm run dev
fi
