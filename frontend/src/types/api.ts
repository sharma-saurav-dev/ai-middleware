export type PromptStatus = 'SUCCESS' | 'NEEDS_CLARIFICATION' | 'ERROR';

export interface PromptRequest {
  prompt: string;
  targetLanguage: string;
  contextId?: string;
}

export interface PromptResponse {
  status: PromptStatus;
  insight?: string;
  clarification?: string;
  requestId: string;
  errors?: Record<string, string>;
}
