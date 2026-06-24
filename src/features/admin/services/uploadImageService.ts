import {
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";

import { storage } from "../../../firebase/storage";

export const uploadImage = async (
  file: File
): Promise<string> => {
  const fileName = `${Date.now()}-${file.name}`;

  const storageRef = ref(
    storage,
    `story-images/${fileName}`
  );

  await uploadBytes(storageRef, file);

  return await getDownloadURL(storageRef);
};