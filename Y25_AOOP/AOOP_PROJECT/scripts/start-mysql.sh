#!/usr/bin/env bash
# PaySmart MySQL Helper Script for macOS Apple Silicon
# Starts MySQL on dedicated port 3307

if /opt/homebrew/opt/mysql/bin/mysqladmin ping -u root -h 127.0.0.1 -P 3307 --silent; then
  echo "✅ MySQL on port 3307 is already running."
  exit 0
fi

echo "🚀 Starting PaySmart MySQL server on port 3307..."
/opt/homebrew/opt/mysql/bin/mysqld \
  --port=3307 \
  --socket=/tmp/mysql_paysmart.sock \
  --mysqlx-port=33070 \
  --mysqlx-socket=/tmp/mysqlx_paysmart.sock \
  --daemonize

sleep 2

if /opt/homebrew/opt/mysql/bin/mysqladmin ping -u root -h 127.0.0.1 -P 3307 --silent; then
  echo "✅ PaySmart MySQL started successfully on port 3307!"
else
  echo "❌ Failed to start MySQL on port 3307. Check /opt/homebrew/var/mysql/Sindes-MacBook-Air.err"
  exit 1
fi
