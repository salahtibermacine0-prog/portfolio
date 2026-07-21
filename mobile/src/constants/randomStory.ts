import {
  AgeGroup,
  StoryCategory,
  StoryDuration,
  StoryGoal,
  StoryRequest,
} from '../types/story';

const ageGroups: AgeGroup[] = ['3-5', '6-8', '9-12'];

const categories: StoryCategory[] = [
  'adventure',
  'animals',
  'fantasy',
  'forest',
  'sea',
  'space',
  'bedtime',
  'educational',
  'values',
  'princesses',
  'knights',
  'islamic',
];

const goals: StoryGoal[] = [
  'honesty',
  'courage',
  'cooperation',
  'respect',
  'cleanliness',
  'patience',
  'confidence',
  'love_of_learning',
  'helping_others',
];

const durations: StoryDuration[] = ['5', '10'];

function randomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function randomStoryRequest(): StoryRequest {
  return {
    age_group: randomItem(ageGroups),
    category: randomItem(categories),
    duration: randomItem(durations),
    goal: randomItem(goals),
    child_name: null,
  };
}
