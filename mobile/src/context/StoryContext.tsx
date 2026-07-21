import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { generateStory } from '../services/storyApi';
import { StoryRequest, StoryResponse } from '../types/story';

interface StoryContextValue {
  story: StoryResponse | null;
  isLoading: boolean;
  error: string | null;
  rating: number;
  generate: (request: StoryRequest) => Promise<boolean>;
  setRating: (value: number) => void;
  reset: () => void;
}

const StoryContext = createContext<StoryContextValue | undefined>(undefined);

export function StoryProvider({ children }: { children: React.ReactNode }) {
  const [story, setStory] = useState<StoryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rating, setRating] = useState(0);

  const generate = useCallback(async (request: StoryRequest) => {
    setIsLoading(true);
    setError(null);
    setRating(0);
    try {
      const result = await generateStory(request);
      setStory(result);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setStory(null);
    setError(null);
    setRating(0);
  }, []);

  const value = useMemo(
    () => ({ story, isLoading, error, rating, generate, setRating, reset }),
    [story, isLoading, error, rating, generate, reset],
  );

  return <StoryContext.Provider value={value}>{children}</StoryContext.Provider>;
}

export function useStory() {
  const context = useContext(StoryContext);
  if (!context) {
    throw new Error('useStory must be used within StoryProvider');
  }
  return context;
}
