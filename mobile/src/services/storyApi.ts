import axios from 'axios';
import Constants from 'expo-constants';

import { StoryRequest, StoryResponse } from '../types/story';

const fallbackUrl = 'http://192.168.1.37:8010';

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ??
  (Constants.expoConfig?.extra?.apiBaseUrl as string | undefined) ??
  fallbackUrl;

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 120000,
  headers: { 'Content-Type': 'application/json' },
});

export async function generateStory(request: StoryRequest): Promise<StoryResponse> {
  try {
    const { data } = await client.post<StoryResponse>('/generate-story', request);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const detail = error.response?.data?.detail;
      throw new Error(
        typeof detail === 'string'
          ? detail
          : 'Could not connect to the story server. Please try again.',
      );
    }
    throw new Error('Something unexpected happened.');
  }
}
