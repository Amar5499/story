import { deleteField, doc, setDoc } from "firebase/firestore";
import { db } from "../../../firebase/firestore";
import type { StoryContent } from "../../../shared/types/story";

export const updateStory = async (
  story: StoryContent
) => {
  const now = new Date().toISOString();

  await setDoc(
    doc(db, "content", "main"),
    {
      ...story,
      photos: deleteField(),
      updatedAt: now,
      createdAt: story.createdAt ?? now,
    },
    { merge: true }
  );
};
