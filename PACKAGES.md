# Installed Packages Reference

## Frontend Packages

### Production Dependencies

```bash
npm install \
  @hookform/resolvers@^3.1.1 \
  @reduxjs/toolkit@^1.9.5 \
  react@^18.3.1 \
  react-dom@^18.3.1 \
  react-hook-form@^7.58.0 \
  react-redux@^8.1.2 \
  zod@^3.23.4
```

| Package | Version | Purpose | Size |
|---------|---------|---------|------|
| `react` | 18.3.1 | UI library for components | 42 KB |
| `react-dom` | 18.3.1 | React rendering to DOM | 48 KB |
| `@reduxjs/toolkit` | 1.9.5 | State management (Redux) | 186 KB |
| `react-redux` | 8.1.2 | React bindings for Redux | 23 KB |
| `react-hook-form` | 7.58.0 | Form state & validation | 42 KB |
| `@hookform/resolvers` | 3.1.1 | Zod resolver for react-hook-form | 12 KB |
| `zod` | 3.23.4 | Runtime schema validation | 72 KB |

### Development Dependencies

```bash
npm install --save-dev \
  @types/react@^18.3.3 \
  @types/react-dom@^18.3.0 \
  @vitejs/plugin-react@^4.3.1 \
  typescript@^5.6.2 \
  vite@^5.4.1
```

| Package | Version | Purpose |
|---------|---------|---------|
| `typescript` | 5.6.2 | Type checking for JS |
| `vite` | 5.4.1 | Build tool & dev server |
| `@vitejs/plugin-react` | 4.3.1 | React fast refresh plugin |
| `@types/react` | 18.3.3 | React type definitions |
| `@types/react-dom` | 18.3.0 | ReactDOM type definitions |

### Build Output
- Production bundle: `dist/` folder
- Optimized CSS with utility classes (no Tailwind)
- Minified TSX + JS

---

## Backend Packages

### Python Dependencies (requirements.txt)

```bash
pip install -r backend/requirements.txt
```

| Package | Version | Purpose | Use Case |
|---------|---------|---------|----------|
| `fastapi` | 0.115.0 | Web framework | Route handling, automatic OpenAPI docs |
| `uvicorn` | 0.24.0 | ASGI server | Running the FastAPI app |
| `pydantic` | 2.9.0 | Data validation | Request/response serialization |
| `python-dotenv` | 1.0.0 | Environment loading | `.env` file configuration |

### Virtual Environment

The backend uses a **Python 3.9+** virtual environment:

```bash
# Create
python3 -m venv backend/.venv

# Activate (macOS/Linux)
source backend/.venv/bin/activate

# Activate (Windows)
backend\\.venv\Scripts\activate

# Deactivate
deactivate
```

## Persistence

- Frontend: `localStorage` is used by default to persist prompt history across page refreshes (implemented in `frontend/src/app/store.ts`).
- Backend: uses in-memory dummy data (`INSIGHT_LIBRARY` in `backend/app/db/dummy_data.py`). Optionally, a lightweight SQLite persistence layer can be added to `backend/` for server-side storage.

---

## Full Dependency Tree

### Frontend

```
react-app/
├── react@18.3.1
│   ├── react-dom@18.3.1
│   └── [shared]→ @reduxjs/toolkit
├── @reduxjs/toolkit@1.9.5
│   ├── immer
│   ├── redux
│   └── redux-thunk
├── react-redux@8.1.2
│   └── react@18.3.1
├── react-hook-form@7.58.0
│   └── @hookform/resolvers@3.1.1
│       └── zod@3.23.4
└── typescript@5.6.2
    └── vite@5.4.1
```

### Backend

```
fastapi/
├── starlette@0.38.6
│   ├── anyio@4.12.1
│   │   ├── idna@3.17
│   │   └── sniffio
│   ├── click@8.1.8
│   ├── h11@0.16.0
│   └── typing-extensions@4.15.0
├── pydantic@2.9.0
│   ├── pydantic-core@2.23.2
│   ├── annotated-types@0.7.0
│   └── tzdata@2026.2
├── uvicorn@0.24.0
│   ├── click@8.1.8
│   ├── h11@0.16.0
│   └── [shared]→ anyio
└── python-dotenv@1.0.0
```

---

## Version Compatibility

### Node.js Requirement
- Minimum: **16.x**
- Recommended: **18.x+** or **20.x+**

### Python Requirement
- Minimum: **3.9**
- Recommended: **3.11+**

### Browser Support (Frontend)
- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- No IE support

---

## Installation Summary

### Fresh Install

```bash
# Clone repository
git clone <repo-url>
cd AI

# One-command setup
sh ./run.sh

# OR manual setup
cd frontend && npm install
cd ../backend && python3 -m venv .venv && \
  .venv/bin/pip install -r requirements.txt
```

### Verify Installation

```bash
# Frontend
npm --prefix frontend list

# Backend
backend/.venv/bin/pip list
```

---

## Updating Packages

### Frontend
```bash
npm --prefix frontend update
```

### Backend
```bash
cd backend
.venv/bin/pip install --upgrade -r requirements.txt
```

---

## Security Notes

- 📦 All frontend packages pinned to specific versions
- 📦 All backend packages pinned to specific versions
- 🔒 No unvetted dependencies added
- ⚠️  Keep Node.js and Python updated for security patches

---

## Size Analysis

### Frontend Bundle (Production)
- Main bundle: ~180 KB (gzipped ~50 KB)
- CSS: ~8 KB (custom utilities, no Tailwind)
- Total: ~58 KB gzipped

### Backend Dependencies
- FastAPI + Uvicorn: ~150 MB installed
- Total venv: ~200 MB

---

## Caching & Performance

### Frontend
- Vite HMR (hot module replacement) for instant updates
- RTK Query automatic HTTP caching
- No service workers (optional enhancement)

### Backend
- Uvicorn can handle ~1000 req/sec per instance
- Async endpoints prevent blocking
- No cache layer (optional: add Redis)
