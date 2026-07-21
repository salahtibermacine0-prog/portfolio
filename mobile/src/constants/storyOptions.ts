import { AgeGroup, StoryCategory, StoryDuration, StoryGoal } from '../types/story';

export interface OptionItem<T extends string = string> {
  labelAr: string;
  value: T;
}

export const ageOptions: OptionItem<AgeGroup>[] = [
  { labelAr: 'Ages 3–5', value: '3-5' },
  { labelAr: 'Ages 6–8', value: '6-8' },
  { labelAr: 'Ages 9–12', value: '9-12' },
];

export const categoryOptions: OptionItem<StoryCategory>[] = [
  { labelAr: 'Adventure', value: 'adventure' },
  { labelAr: 'Animals', value: 'animals' },
  { labelAr: 'Fantasy', value: 'fantasy' },
  { labelAr: 'Forest', value: 'forest' },
  { labelAr: 'Ocean', value: 'sea' },
  { labelAr: 'Space', value: 'space' },
  { labelAr: 'Bedtime', value: 'bedtime' },
  { labelAr: 'Educational', value: 'educational' },
  { labelAr: 'Values', value: 'values' },
  { labelAr: 'Princesses', value: 'princesses' },
  { labelAr: 'Knights', value: 'knights' },
  { labelAr: 'Faith', value: 'islamic' },
];

export const durationOptions: OptionItem<StoryDuration>[] = [
  { labelAr: '5 minutes', value: '5' },
  { labelAr: '10 minutes', value: '10' },
  { labelAr: '15 minutes', value: '15' },
];

export const goalOptions: OptionItem<StoryGoal>[] = [
  { labelAr: 'Honesty', value: 'honesty' },
  { labelAr: 'Courage', value: 'courage' },
  { labelAr: 'Teamwork', value: 'cooperation' },
  { labelAr: 'Respect', value: 'respect' },
  { labelAr: 'Cleanliness', value: 'cleanliness' },
  { labelAr: 'Patience', value: 'patience' },
  { labelAr: 'Confidence', value: 'confidence' },
  { labelAr: 'Love of learning', value: 'love_of_learning' },
  { labelAr: 'Helping others', value: 'helping_others' },
];

export const categoryVisuals: Record<
  StoryCategory,
  { emoji: string; color: string; lottie?: number }
> = {
  adventure: { emoji: '🗺️', color: '#FF9800' },
  animals: { emoji: '🦁', color: '#8BC34A' },
  fantasy: { emoji: '✨', color: '#AB47BC' },
  forest: { emoji: '🌲', color: '#2E7D32' },
  sea: { emoji: '🌊', color: '#0288D1' },
  space: { emoji: '🚀', color: '#3949AB' },
  bedtime: { emoji: '🌙', color: '#5C6BC0' },
  educational: { emoji: '📚', color: '#00897B' },
  values: { emoji: '💛', color: '#F9A825' },
  princesses: { emoji: '👑', color: '#EC407A' },
  knights: { emoji: '🛡️', color: '#6D4C41' },
  islamic: { emoji: '🕌', color: '#00796B' },
};
