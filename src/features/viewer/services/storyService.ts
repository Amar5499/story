import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase/firestore";
import {
  normalizeStory,
  type StoryContent,
} from "../../../shared/types/story";

export const getStoryContent = async (): Promise<StoryContent | null> => {
  const snapshot = await getDoc(doc(db, "content", "main"));

  if (!snapshot.exists()) return null;

  return normalizeStory(snapshot.data() as Partial<StoryContent>);
};
