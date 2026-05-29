# AI Prompt Middleware

A production-ready AI middleware application with a React + TypeScript frontend and FastAPI backend.

## Architecture

- Frontend: `React`, `TypeScript`, `Vite`, `Redux Toolkit`, `RTK Query`, `React Hook Form`, `Zod`
- Backend: `FastAPI`, `Python`, `Pydantic`
- Clean architecture with modular folder structure, reusable components, validation, and pagination.

## Workspace Structure

- `frontend/` — React application
- `backend/` — FastAPI backend

## Run Locally

### Full stack

From the repository root, run:

```bash
sh ./run.sh
```

This script will:
- install frontend dependencies and launch Vite
- create the `backend/.venv` virtual environment if needed
- install backend dependencies inside the venv
- start the backend with Uvicorn

### Frontend only

```bash
cd frontend
npm install
npm run dev
```

### Backend only

```bash
cd backend
./.venv/bin/python -m pip install -r requirements.txt
./.venv/bin/uvicorn app.main:app --reload
```

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) - Complete tech stack, folder structure, and system design
- [HOW_IT_WORKS.md](HOW_IT_WORKS.md) - User journey and data flow from UI to backend
- [PACKAGES.md](PACKAGES.md) - All frontend and backend dependency details

Notes:

- Prompt history is persisted locally in the browser (`localStorage`) by the frontend Redux store so records survive refresh. You can opt for server-side persistence (SQLite) if you need shared storage across devices.
- Backend AI responses now include a short prompt summary snippet so returned insights reflect the submitted prompt.


## Best Practices

- Keep services and routes separate in backend
- Keep API clients and state management separate in frontend
- Use `React.memo`, `useMemo`, and `useCallback` for large list rendering
- Validate form values with `Zod` and `React Hook Form`
