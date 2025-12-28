import { SuccessStory } from './types';

// All other static data has been migrated to Supabase.
// Data is fetched directly in the components that need it.
// You can populate your Supabase database using the provided `supabase/schema.sql` file.

export const SUCCESS_STORIES_DATA: SuccessStory[] = [
  {
    id: 1,
    pet_name: 'Max',
    adopter_name: 'The Johnson Family',
    story: 'Max has brought so much joy into our lives! He loves his daily walks in the park and has become the best cuddle buddy. We can\'t imagine our home without him.',
    image: 'max'
  },
  {
    id: 2,
    pet_name: 'Bella',
    adopter_name: 'Sarah',
    story: 'Adopting Bella was the best decision I\'ve ever made. She is the sweetest, most gentle cat. She loves napping in sunbeams and chasing her favorite feather toy.',
    image: 'bella'
  },
  {
    id: 3,
    pet_name: 'Charlie',
    adopter_name: 'Mark',
    story: 'Charlie is a character! This little bird fills my apartment with cheerful chirps every morning. He\'s learned to whistle a tune and is a wonderful, low-maintenance companion.',
    image: 'charlie'
  },
];
