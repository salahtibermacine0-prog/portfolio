export type AgeGroup = '3-5' | '6-8' | '9-12';

export type StoryCategory =
  | 'adventure'
  | 'animals'
  | 'fantasy'
  | 'forest'
  | 'sea'
  | 'space'
  | 'bedtime'
  | 'educational'
  | 'values'
  | 'princesses'
  | 'knights'
  | 'islamic';

export type StoryDuration = '5' | '10' | '15';

export type StoryGoal =
  | 'honesty'
  | 'courage'
  | 'cooperation'
  | 'respect'
  | 'cleanliness'
  | 'patience'
  | 'confidence'
  | 'love_of_learning'
  | 'helping_others';

export interface StoryRequest {
  age_group: AgeGroup;
  category: StoryCategory;
  duration: StoryDuration;
  goal: StoryGoal;
  child_name?: string | null;
}

export interface StoryResponse {
  title: string;
  story: string;
  paragraphs: string[];
  audio_url: string;
  category: StoryCategory;
}
