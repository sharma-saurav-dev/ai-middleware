import { createApi } from '@reduxjs/toolkit/query/react';
import { apiClient } from './apiClient';
import { PromptRequest, PromptResponse } from '../types/api';

export const promptApi = createApi({
  reducerPath: 'promptApi',
  baseQuery: apiClient,
  endpoints: (builder) => ({
    submitPrompt: builder.mutation<PromptResponse, PromptRequest>({
      query: (body) => ({
        url: '/prompt',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useSubmitPromptMutation } = promptApi;
