import { configureStore } from '@reduxjs/toolkit';
import { promptApi } from '../api/promptApi';
import promptReducer from '../features/prompt/promptSlice';

const PERSIST_KEY = 'promptHistory';

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(PERSIST_KEY);
    if (!raw) return undefined;
    const items = JSON.parse(raw);
    return { promptHistory: { items } };
  } catch (err) {
    console.warn('Failed to load persisted state', err);
    return undefined;
  }
}

const preloadedState = typeof window !== 'undefined' ? loadPersistedState() : undefined;

export const store = configureStore({
  preloadedState,
  reducer: {
    [promptApi.reducerPath]: promptApi.reducer,
    promptHistory: promptReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(promptApi.middleware),
});

// Persist prompt history items to localStorage on changes
store.subscribe(() => {
  try {
    const state = store.getState() as any;
    const items = state?.promptHistory?.items || [];
    localStorage.setItem(PERSIST_KEY, JSON.stringify(items));
  } catch (err) {
    // fail silently
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
