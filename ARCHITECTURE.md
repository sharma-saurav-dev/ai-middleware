# AI Prompt Middleware - Architecture & Installation Guide

## Overview

This is a production-grade **full-stack AI prompt middleware application** with a modern React frontend and FastAPI backend. The system allows users to submit prompts, get AI insights, with pagination, search, and filtering capabilities.

---

## Tech Stack

### Frontend
- **React 18.3.1** - UI library
- **TypeScript 5.6.2** - Type-safe JavaScript
- **Vite 5.4.1** - Lightning-fast build tool and dev server
- **Redux Toolkit 1.9.5** - State management
- **RTK Query** - Data fetching & caching built into Redux
- **React Hook Form 7.58.0** - Form handling and validation
- **Zod 3.23.4** - Schema validation
- **Custom CSS** - No framework dependencies required

### Backend
- **FastAPI 0.115.0** - Modern async Python web framework
- **Uvicorn 0.24.0** - ASGI server for FastAPI
- **Pydantic 2.9.0** - Data validation and serialization
- **Python 3.9+** - Runtime environment

---

## Project Structure

```
AI/
├── README.md                    # Quick start guide
├── ARCHITECTURE.md              # This file
├── package.json                 # Root npm scripts
├── run.sh                       # Full-stack startup script
├── .gitignore                   # Git exclusions
│
├── frontend/                    # React + TypeScript application
│   ├── package.json             # npm dependencies
│   ├── tsconfig.json            # TypeScript configuration
│   ├── vite.config.ts           # Vite build config
│   ├── index.html               # HTML entry point
│   ├── .env                     # Environment variables
│   └── src/
│       ├── main.tsx             # React entrypoint
│       ├── App.tsx              # Root component
│       ├── styles.css           # Global CSS (utility classes)
│       │
│       ├── app/
│       │   └── store.ts         # Redux store setup + RTK Query
│       │
│       ├── api/
│       │   ├── apiClient.ts     # Shared fetch config
│       │   └── promptApi.ts     # RTK Query API slice
│       │
│       ├── features/
│       │   ├── prompt/
│       │   │   ├── PromptForm.tsx       # Form component
│       │   │   └── promptSlice.ts       # Redux slice for history
│       │   └── insights/
│       │       └── InsightList.tsx      # Table component
│       │
│       ├── pages/
│       │   └── HomePage.tsx     # Main page with layout
│       │
│       ├── components/
│       │   ├── Button.tsx       # Reusable button
│       │   ├── InputField.tsx   # Text input with error display
│       │   ├── SelectField.tsx  # Dropdown select
│       │   ├── Pagination.tsx   # Pagination controls
│       │   └── EmptyState.tsx   # Empty state placeholder
│       │
│       ├── hooks/
│       │   ├── useAppHooks.ts   # Typed Redux hooks
│       │   └── useDebounce.ts   # Debounce hook
│       │
│       ├── schemas/
│       │   └── promptSchema.ts  # Zod schema for form
│       │
│       ├── types/
│       │   ├── api.ts           # API request/response types
│       │   └── prompt.ts        # Prompt history types
│       │
│       └── utils/
│           ├── filter.ts        # Search/filter logic
│           └── sorting.ts       # Sort logic
│
├── backend/                     # FastAPI application
│   ├── requirements.txt         # Python dependencies
│   ├── pyproject.toml           # Modern packaging config
│   ├── .env.example             # Environment template
│   ├── .venv/                   # Virtual environment (created on first run)
│   └── app/
│       ├── main.py              # FastAPI app initialization + CORS
│       │
│       ├── api/
│       │   └── routes/
│       │       └── prompt.py    # API endpoints
│       │
│       ├── schemas/
│       │   ├── prompt.py        # Request validation (Pydantic)
│       │   └── response.py      # Response schemas
│       │
│       ├── services/
│       │   ├── ai_service.py    # Dummy AI logic
│       │   └── prompt_service.py # Business logic layer
│       │
│       ├── core/
│       │   └── config.py        # Configuration + env vars
│       │
│       ├── utils/
│       │   └── pagination.py    # Pagination helper
│       │
│       └── db/
│           └── dummy_data.py    # Sample data + fixtures
```

---

## Architecture

### Frontend Architecture

**Data Flow:**
```
User Input (PromptForm)
    ↓
React Hook Form + Zod Validation
    ↓
Valid? → RTK Query API Call
    ↓
Response Received
    ↓
Redux Action (addPromptLog)
    ↓
Redux Store Update
    ↓
HomePage Re-renders with New Data
    ↓
Pagination / Search / Sort / Filter Applied
    ↓
Render InsightList + Pagination Controls
```

**Key Features:**
 
 - **Persistence**: Prompt history is persisted to `localStorage` by the Redux store so entries survive page refreshes. Server-side persistence (SQLite) is optional and can be added later.

### Backend Architecture

**Request Handling:**
```
POST /prompt (PromptRequest)
    ↓
Route Handler (app/api/routes/prompt.py)
    ↓
Validate Request (5+ char prompt, supported language)
    ↓
PromptService.process_prompt()
    ↓
AIService.generate_response()
    ↓
Check for Clarification Triggers
    ↓
Return PromptResponse (status: SUCCESS | NEEDS_CLARIFICATION)
    ↓
JSON Response to Frontend
```

**Supported Languages:** `english`, `spanish`, `french`, `german`

**Clarification Triggers:** `clarify`, `unclear`, `more details`, `more information`

**Response Shape:**
```json
{
  "status": "SUCCESS",
  "insight": "This prompt can be improved...",
  "clarification": null,
  "requestId": "uuid-here",
  "errors": null
}
```

---

## Package Dependencies

### Frontend (`npm`)

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | 18.3.1 | UI library |
| `react-dom` | 18.3.1 | DOM rendering |
| `typescript` | 5.6.2 | Type checking |
| `vite` | 5.4.1 | Build tool |
| `@vitejs/plugin-react` | 4.3.1 | React plugin for Vite |
| `@reduxjs/toolkit` | 1.9.5 | Redux state mgmt |
| `react-redux` | 8.1.2 | Redux bindings for React |
| `react-hook-form` | 7.58.0 | Form handling |
| `@hookform/resolvers` | 3.1.1 | Form validation resolver |
| `zod` | 3.23.4 | Schema validation |

### Backend (`pip`)

| Package | Version | Purpose |
|---------|---------|---------|
| `fastapi` | 0.115.0 | Web framework |
| `uvicorn` | 0.24.0 | ASGI server |
| `pydantic` | 2.9.0 | Data validation |
| `python-dotenv` | 1.0.0 | Environment variables |

---

## Installation & Setup

### Prerequisites
- **Node.js 16+** (for frontend)
- **Python 3.9+** (for backend)
- **git** (for cloning)

### One-Command Setup (Full Stack)

From the repository root:

```bash
sh ./run.sh
```

This script will:
1. Navigate to `frontend/` and install npm dependencies
2. Start Vite dev server on `http://localhost:5173`
3. Navigate to `backend/` and create `.venv` if missing
4. Install backend dependencies in the venv
5. Start Uvicorn server on `http://127.0.0.1:8000`

### Manual Setup

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

**Vite will start on:** `http://localhost:5173`

**Build for production:**
```bash
npm run build
```

#### Backend

```bash
cd backend
python3 -m venv .venv
.venv/bin/python -m pip install --upgrade pip
.venv/bin/pip install -r requirements.txt
.venv/bin/uvicorn app.main:app --reload
```

**Uvicorn will start on:** `http://127.0.0.1:8000`

**Environment Variables (.env):**
```
API_HOST=127.0.0.1
API_PORT=8000
```

---

## API Endpoints

### POST /prompt
Submit a new prompt for processing.

**Request:**
```json
{
  "prompt": "How can I improve my writing?",
  "targetLanguage": "english",
  "contextId": "optional-uuid-here"
}
```

**Response (200 OK):**
```json
{
  "status": "SUCCESS",
  "insight": "This prompt can be improved by clarifying the desired output and adding a concrete goal.",
  "clarification": null,
  "requestId": "a1b2c3d4-e5f6-7890",
  "errors": null
}
```

**Error (400 Bad Request):**
```json
{
  "detail": {"prompt": "Prompt must be at least 5 characters and cannot be empty."}
}
```

### GET /insights
Retrieve paginated insight records.

**Query Parameters:**
- `page` (int, default: 1) - Page number
- `page_size` (int, default: 10, max: 50) - Items per page

**Response (200 OK):**
```json
{
  "page": 1,
  "pageSize": 10,
  "totalPages": 2,
  "totalItems": 20,
  "items": [
    {
      "id": "1",
      "prompt": "Sample insight prompt 1",
      "language": "english",
      "status": "SUCCESS",
      "insight": "Dummy insight message for item 1.",
      "clarification": null,
      "createdAt": "2026-05-29T12:34:56Z"
    }
  ]
}
```

---

## Frontend Workflow

### 1. User Submits Prompt

User fills in the form:
- **Prompt**: Must be 5+ characters
- **Target Language**: Select from dropdown (english, spanish, french, german)
- **Context ID**: Optional UUID

Form validation ensures all required fields are present and valid before enabling the submit button.

### 2. API Request

Form submission triggers RTK Query mutation:
```typescript
await submitPrompt({
  prompt: "...",
  targetLanguage: "english",
  contextId: undefined
}).unwrap();
```

### 3. Response Handling

On success:
- Dispatch `addPromptLog()` action to Redux
- Store new entry in `promptHistory.items` array
- Reset form fields
- Update UI with new insight

On error:
- Display error message below the form
- Keep form values intact for retry

### 4. Insights Table

Data from Redux state populates the insights table:
- **Search**: Debounced filter across prompt, language, status
- **Sort**: Toggle A-Z / Z-A by prompt text
- **Pagination**: Navigate pages with numbered buttons
- **Display**: Table shows prompt, language, status, insight/clarification, timestamp

---

## Backend Workflow

### Request Validation

1. Check if prompt length ≥ 5 characters
2. Check if language is in supported list
3. Reject invalid requests with 400 error

### Prompt Processing

1. **AIService.generate_response()** checks for clarification triggers
2. If trigger found → return `NEEDS_CLARIFICATION` status
3. Otherwise → return `SUCCESS` with preset insight for language
4. Wrap response in `PromptResponse` schema with unique `requestId`

### Data Persistence

Currently using in-memory dummy data:
- `INSIGHT_LIBRARY` stores 20 sample records
- `/insights` endpoint pagination slices the list
- No database integration (placeholder for future)

---

## Performance Optimizations

### Frontend

1. **React.memo** - Memoizes components to prevent re-renders on prop changes
2. **useMemo** - Caches computed values (sorted/filtered items, pagination)
3. **useCallback** - Stabilizes callback references (handlers)
4. **Debounced Search** - 250ms delay to reduce filtering re-renders
5. **RTK Query** - Automatic caching of API responses

### Backend

1. **Async Endpoints** - Non-blocking request handling with `async`/`await`
2. **Pydantic Validation** - Fast, compiled schema validation
3. **Middleware** - CORS configured globally for efficiency

---

## Development Best Practices

### Frontend

- Use TypeScript for all new files
- Keep components under 300 lines
- Extract reusable UI into `components/`
- Place feature-specific logic in `features/`
- Use Redux for data shared across pages
- Validate forms with Zod before submission

### Backend

- Define schemas in `schemas/`
- Keep business logic in service layers
- Validate requests at route handlers
- Return structured error responses
- Add docstrings to all classes/functions
- Keep routes minimal (delegation to services)

---

## Troubleshooting

### Frontend Build Fails
```bash
rm -rf frontend/node_modules frontend/dist
npm --prefix frontend install
npm --prefix frontend run dev
```

### Backend Won't Start
```bash
cd backend
rm -rf .venv
python3 -m venv .venv
.venv/bin/pip install --upgrade pip
.venv/bin/pip install -r requirements.txt
.venv/bin/uvicorn app.main:app --reload
```

### CORS Errors
Ensure backend is running on `http://127.0.0.1:8000`. Frontend `.env` should have:
```
VITE_API_BASE_URL=http://127.0.0.1:8000
```

---

## Future Enhancements

1. **Real Database** - Replace dummy data with PostgreSQL
2. **Authentication** - Add JWT-based user sessions
3. **Real AI Integration** - Connect to OpenAI, Claude, or local LLM
4. **Caching** - Redis for frequently accessed insights
5. **Analytics** - Track prompt submissions and user behavior
6. **Multi-language UI** - i18n support for frontend
7. **Dark Mode** - CSS variables for theme switching
8. **WebSockets** - Real-time insight generation updates

---

## License

This project is provided as-is for educational and demonstration purposes.
