export interface StoryContent {
  title: string;
  subtitle: string;
  letter: string;

  secretMessage?: string;

  photos?: string[];

  musicUrl?: string;

  quote?: string;

  createdAt?: string;
  updatedAt?: string;
}