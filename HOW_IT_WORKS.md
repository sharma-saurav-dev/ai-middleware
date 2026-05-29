# How It Works - Complete Flow

## User Journey

### Step 1: User Opens the App

```
Browser → http://localhost:5173
         ↓
    Vite DevServer
         ↓
    React App Loads (main.tsx)
         ↓
    Redux Store Initialized
         ↓
    HomePage Rendered
```

**What's happening:**
- Frontend connects to Redux store
- RTK Query API client ready to make requests
- UI shows empty "No insights yet" state
- Form fields are ready for input

---

### Step 2: User Fills Out the Form

```
User Types in Form
    ↓
React Hook Form Tracks Changes
    ↓
Zod Schema Validates in Real-Time
    ↓
Submit Button Enabled/Disabled Based on Validity
    ├ Valid: Button is active
    └ Invalid: Button is disabled
```

**Validations:**
- Prompt: Must be 5+ characters
- Target Language: Must be selected
- Context ID: Optional (if filled, must be valid UUID)

---

### Step 3: User Submits the Form

```
Click "Submit Prompt"
    ↓
handleSubmit() Triggered
    ↓
Form Values Passed to onSubmit Handler
    ↓
Create Request Payload:
{
  "prompt": "user text",
  "targetLanguage": "english",
  "contextId": undefined
}
    ↓
RTK Query Mutation: submitPrompt(payload)
    ↓
HTTP POST Request Sent to Backend
    Target: http://127.0.0.1:8000/prompt
    Headers: Content-Type: application/json
    Body: Payload
```

---

### Step 4: Backend Receives Request

```
Uvicorn Server Receives POST /prompt
    ↓
FastAPI Route Handler (submit_prompt)
    ↓
Validate Request:
├─ Is prompt.length >= 5? 
├─ Is prompt not empty?
└─ Is targetLanguage in supported list?
    ↓
If Invalid → Return 400 Error
    ↓
If Valid → Call PromptService.process_prompt()
```

**Backend Validation:**
- Prompt must be 5+ non-whitespace characters
- Supported languages: english, spanish, french, german
- contextId optional (validated as UUID if provided)

---

### Step 5: AI Service Processes Prompt

```
PromptService.process_prompt(request)
    ↓
AIService.generate_response(prompt, language)
    ↓
Check if prompt contains clarification triggers:
        insight = PRESET_INSIGHTS.get(target_language.lower(), PRESET_INSIGHTS['english'])
        # Include a small prompt summary so outputs reflect the input
        message = f"{insight} Summary: \"{snippet}\". Translated output will focus on {target_language}."
- "more information"
    ↓
If Trigger Found:
    return {
        "status": "NEEDS_CLARIFICATION",
        "message": "I need more details to provide the best results."
    }
    ↓
If No Trigger:
    return {
        "status": "SUCCESS",
        "message": "[Preset insight for language]. Translated output will focus on {language}."
    }
```

**Preset Insights by Language:**
- **English**: "This prompt can be improved by clarifying the desired output..."
- **Spanish**: "Esta solicitud puede mejorarse especificando..."
- **French**: "Cette invite peut être enrichie..."
- **German**: "Dieser Prompt lässt sich verbessern..."

---

### Step 6: Backend Returns Response

```
PromptService Wraps AI Response in PromptResponse Schema:
{
  "status": "SUCCESS",
  "insight": "...insight text...",
  "clarification": null,
  "requestId": "550e8400-e29b-41d4-a716-446655440000",
  "errors": null
}
    ↓
FastAPI Serializes to JSON
    ↓
HTTP 200 Response Sent to Frontend
    Headers: Content-Type: application/json
```

---

### Step 7: Frontend Receives Response

```
RTK Query Receives Response
    ↓
Is Success (200)?
    ├ YES → Unwrap response
    └ NO → Catch error
    ↓
onSubmit Handler Receives Result
    ↓
Dispatch Redux Action: addPromptLog({
    id: result.requestId,
    request: originalRequest,
    response: result,
    createdAt: ISO 8601 timestamp
})
    ↓
Redux Store Updated:
    promptHistory.items = [newItem, ...oldItems]
    (Limit to 100 most recent)
    ↓
Form Reset (all fields cleared)
    ↓
HomePage Re-renders
    ↓
New Insight Appears in Table
```

---

### Step 8: User Sees Insight in Table
```
Redux State Updates
    ↓
HomePage Component Re-renders
    ↓
Each log item becomes a row with:
- id
 - Persistence: The frontend persists `promptHistory` to `localStorage`, so stored records remain after page refreshes.
- status (SUCCESS or NEEDS_CLARIFICATION)
- insight or clarification text
- created timestamp
    ↓
Apply Search Filter (debounced 250ms)
    ↓
Apply Sort (A-Z or Z-A by prompt)
    ↓
Slice Into Pages (10 items per page)
    ↓
Render:
├─ InsightList Table (current page items)
├─ Pagination Controls (numbered buttons)
└─ Search Input
```

---

### Step 9: User Interacts with Results

#### Search Insights
```
User Types in Search Box
    ↓
Debounce 250ms
    ↓
Filter insights by:
- Prompt text
- Language
- Status
- Insight/Clarification text
    ↓
Update displayed results
```

#### Sort Results
```
User Clicks "Sort A-Z" Button
    ↓
Toggle Sort Direction (asc ↔ desc)
    ↓
Re-sort all filtered items by prompt text
    ↓
Reset to page 1
    ↓
Display sorted insights
```

#### Navigate Pages
```
User Clicks Page Number Button
    ↓
Set current page in React state
    ↓
Slice insights array:
    start = (page - 1) * 10
    end = start + 10
    ↓
Display page items
```

---

## Data Flow Architecture

### State Management (Redux)

```
Store: {
  promptHistory: {
    items: [
      {
        id: "uuid",
        request: { prompt, targetLanguage, contextId },
        response: { status, insight, clarification, requestId, errors },
        createdAt: "2026-05-29T..."
      },
      ...
    ]
  },
  promptApi: {
    // RTK Query cache for API responses
  }
}
```

### API Layer

```
Frontend Component
    ↓
useSubmitPromptMutation() Hook
    ↓
RTK Query Mutation Factory
    ↓
apiClient (fetchBaseQuery)
    ↓
HTTP POST http://127.0.0.1:8000/prompt
    ↓
Backend Response
    ↓
RTK Query Cache Updated
    ↓
Component Receives Result
```

---

## Error Handling

### Frontend Errors

```
API Request Fails
    ↓
catch(error) in onSubmit
    ↓
Extract error message:
    error?.data?.detail || "Unable to submit your prompt."
    ↓
Set apiError state
    ↓
Display error message in red text
    ↓
Form values preserved for retry
```

### Backend Errors

```
Validation Fails
    ↓
HTTPException(status_code=400, detail={...})
    ↓
Return JSON:
{
  "detail": {
    "prompt": "Prompt must be at least 5 characters...",
    "targetLanguage": "Unsupported language 'xyz'."
  }
}
    ↓
Frontend Shows Error
```

---

## Performance Considerations

### Frontend Optimizations

1. **React.memo** - Components don't re-render unnecessarily
2. **useMemo** - Expensive computations cached:
   - Transform history to rows
   - Filter items
   - Sort items
   - Slice to page
3. **useCallback** - Handler functions are stable
4. **Debounced Search** - Only filter every 250ms, not on every keystroke
5. **RTK Query** - API responses cached automatically

### Backend Optimizations

1. **Async Routes** - Non-blocking I/O
2. **In-Memory Data** - No database calls (for now)
3. **Pydantic Validation** - Pre-compiled schema validation
4. **CORS Middleware** - Configured globally

---

## Real-Time Flow Diagram

```
┌─────────┐
│ Browser │
│ React   │
└────┬────┘
     │ User fills form
     ├→ [Form] validates with Zod
     │ Valid? Enable button
     │
     │ User clicks Submit
     ├→ [Redux] dispatch mutation
     │ [RTK Query] POST /prompt
     │
     ├────────────────────────────────────────┐
     │ NETWORK REQUEST                         │
     │ POST /prompt                            │
     │ Content-Type: application/json         │
     │ Body: {prompt, targetLanguage}         │
     └────────────────────────────────────────┤
                                              │
                                ┌─────────────┼──────┐
                                │   Backend   │      │
                                │   FastAPI   │      │
                                └─────┬───────┘      │
                                      │              │
                                      ├→ [Route] validate()
                                      ├→ [Service] process_prompt()
                                      ├→ [AI] generate_response()
                                      ├→ Check triggers
                                      ├→ Return response
                                      │
                                ┌─────┴───────────────┐
                                │ Response created    │
                                │ 200 OK              │
                                │ {status, insight...}│
                                └─────┬───────────────┘
                                      │
     ┌──────────────────────────────────────────────────┐
     │ NETWORK RESPONSE                                 │
     │ 200 OK                                           │
     │ Content-Type: application/json                   │
     │ Body: {status, insight, requestId...}           │
     └──────────────────────────────────────────────────┤
     │
     ├→ [RTK Query] cache response
     ├→ [Redux] addPromptLog action
     │ Store entry in promptHistory
     ├→ [Form] reset()
     │ Clear inputs
     ├→ [HomePage] re-render
     │ Transform history
     ├→ [Filter] debounce search
     ├→ [Sort] A-Z/Z-A
     ├→ [Paginate] page 1 of N
     ├→ [Render] InsightList + Pagination
     │
     └→ ✅ User sees new insight in table
```

---

## Common Scenarios

### Scenario 1: Valid Prompt Submission
```
Input: "How can I improve my writing skills?"
Language: "english"
    ↓
Backend: No clarification triggers found
    ↓
Response: status="SUCCESS"
Insight: "(preset text) Translated output will focus on english."
    ↓
Result: New row appears in insights table
```

### Scenario 2: Clarification Needed
```
Input: "Please clarify the requirements"
Language: "spanish"
    ↓
Backend: "clarify" trigger detected
    ↓
Response: status="NEEDS_CLARIFICATION"
Message: "I need more details to provide the best results."
    ↓
Result: Row shows clarification message
```

### Scenario 3: Invalid Input
```
Input: "Hi"
Language: "english"
    ↓
Frontend: Zod validation fails
    ↓
Result: Submit button disabled
Input error: "Prompt must be at least 5 characters"
```

### Scenario 4: Unsupported Language
```
Input: "Tell me more"
Language: "klingon"
    ↓
Backend: "klingon" not in supported list
    ↓
Response: 400 Error
Message: "Unsupported language 'klingon'."
    ↓
Result: Error displayed, form preserved for retry
```

---

## Debugging Tips

### Check Form State
```javascript
// In browser console:
// See current Redux state
store.getState().promptHistory.items
```

### Check API Requests
```
DevTools → Network tab
Look for POST requests to /prompt
Check request/response JSON
```

### Check Backend Logs
```
Terminal where uvicorn runs:
Shows incoming requests
Shows validation errors
Shows response times
```

### Enable More Logging
```javascript
// Add console.log in PromptForm.tsx onSubmit:
console.log('Request:', requestPayload);
console.log('Response:', result);
console.log('Redux State:', store.getState());
```
