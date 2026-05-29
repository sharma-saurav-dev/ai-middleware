import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAppDispatch } from '../../hooks/useAppHooks';
import { useSubmitPromptMutation } from '../../api/promptApi';
import { addPromptLog } from './promptSlice';
import { promptSchema, PromptFormValues } from '../../schemas/promptSchema';
import Button from '../../components/Button';
import InputField from '../../components/InputField';
import SelectField from '../../components/SelectField';
import { PromptRequest } from '../../types/api';

const languageOptions = [
  { value: 'english', label: 'English' },
  { value: 'spanish', label: 'Spanish' },
  { value: 'french', label: 'French' },
  { value: 'german', label: 'German' },
];

const PromptForm = () => {
  const dispatch = useAppDispatch();
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitPrompt, { isLoading }] = useSubmitPromptMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<PromptFormValues>({
    mode: 'onTouched',
    resolver: zodResolver(promptSchema),
    defaultValues: { prompt: '', targetLanguage: '', contextId: '' },
  });

  const onSubmit = useCallback(
    async (values: PromptFormValues) => {
      setApiError(null);
      const requestPayload: PromptRequest = {
        prompt: values.prompt,
        targetLanguage: values.targetLanguage,
        contextId: values.contextId && values.contextId.length > 0 ? values.contextId : undefined,
      };

      try {
        const result = await submitPrompt(requestPayload).unwrap();
        dispatch(
          addPromptLog({
            id: result.requestId,
            request: requestPayload,
            response: result,
            createdAt: new Date().toISOString(),
          }),
        );
        reset();
      } catch (error: any) {
        setApiError(error?.data?.detail || 'Unable to submit your prompt.');
      }
    },
    [dispatch, reset, submitPrompt],
  );

  return (
    <section className="p-6 border rounded-lg shadow-sm bg-white">
      <h2 className="text-xl font-semibold mb-4">Prompt Submission</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="Prompt"
          placeholder="Enter your prompt..."
          {...register('prompt')}
          error={errors.prompt?.message}
        />
        <SelectField
          label="Target Language"
          options={languageOptions}
          {...register('targetLanguage')}
          error={errors.targetLanguage?.message}
        />
        <InputField
          label="Context ID (optional)"
          placeholder="Paste a UUID if available"
          {...register('contextId')}
          error={errors.contextId?.message}
        />
        {apiError ? <p className="text-sm text-red-600 mb-3">{apiError}</p> : null}
        <Button label={isLoading ? 'Submitting...' : 'Submit Prompt'} type="submit" disabled={!isValid || isLoading} />
      </form>
    </section>
  );
};

export default PromptForm;
