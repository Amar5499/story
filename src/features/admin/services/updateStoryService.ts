import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebase/firestore";
import type { StoryContent } from "../../../shared/types/story";

export const updateStory = async (
  story: StoryContent
) => {
  await updateDoc(
    doc(db, "content", "main"),
    {
      ...story,
      updatedAt: new Date().toISOString(),
    }
  );
};