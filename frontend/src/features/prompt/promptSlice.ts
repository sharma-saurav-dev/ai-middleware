import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PromptLogItem } from '../../types/prompt';

export interface PromptHistoryState {
  items: PromptLogItem[];
}

const initialState: PromptHistoryState = {
  items: [],
};

const promptSlice = createSlice({
  name: 'promptHistory',
  initialState,
  reducers: {
    addPromptLog: (state, action: PayloadAction<PromptLogItem>) => {
      state.items.unshift(action.payload);
      if (state.items.length > 100) {
        state.items.pop();
      }
    },
  },
});

export const { addPromptLog } = promptSlice.actions;
export default promptSlice.reducer;
