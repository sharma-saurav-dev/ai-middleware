import { z } from 'zod';

export const promptSchema = z.object({
  prompt: z.string().min(5, 'Prompt must be at least 5 characters'),
  targetLanguage: z.string().min(1, 'Please select a target language'),
  contextId: z.union([z.string().uuid(), z.literal('')]).optional(),
});

export type PromptFormValues = z.infer<typeof promptSchema>;
