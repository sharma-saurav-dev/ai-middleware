#!/usr/bin/env sh
set -e

echo "Starting frontend..."
cd frontend
npm install
npm run dev &
frontend_pid=$!

cd ../backend
if [ ! -d ".venv" ]; then
  echo "Virtual environment not found. Creating .venv..."
  python3 -m venv .venv
  .venv/bin/python -m pip install --upgrade pip
  .venv/bin/pip install -r requirements.txt
fi

echo "Starting backend..."
./.venv/bin/uvicorn app.main:app --reload

wait $frontend_pid
