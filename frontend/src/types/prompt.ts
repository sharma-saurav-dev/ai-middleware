import { PromptRequest, PromptResponse } from './api';

export interface PromptLogItem {
  id: string;
  request: PromptRequest;
  response: PromptResponse;
  createdAt: string;
}

export interface InsightRow {
  id: string;
  prompt: string;
  language: string;
  status: PromptResponse['status'];
  insight?: string;
  clarification?: string;
  createdAt: string;
}
