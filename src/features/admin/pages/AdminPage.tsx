import { useEffect, useState } from "react";

import AdminLogin from "../components/AdminLogin";
import AdminHeader from "../components/AdminHeader";
import LoadingScreen from "../components/LoadingScreen";
import StorySectionCard from "../components/StorySectionCard";
import TextInput from "../components/TextInput";
import TextAreaInput from "../components/TextAreaInput";
// import PhotoUploadSection from "../components/PhotoUploadSection";
import SaveButton from "../components/SaveButton";

import { getStoryContent } from "../../viewer/services/storyService";
import { updateStory } from "../services/updateStoryService";

import type { StoryContent } from "../../../shared/types/story";
// import { uploadImage } from "../services/uploadImageService";

const AdminPage = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [authenticated, setAuthenticated] = useState(
    localStorage.getItem("story_admin_authenticated") === "true"
  );

  const [story, setStory] = useState<StoryContent>({
    title: "",
    subtitle: "",
    letter: "",
    quote: "",
    secretMessage: "",
    musicUrl: "",
    photos: [],
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getStoryContent();

        if (data) {
          setStory(data);
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const saveStory = async () => {
    try {
      setSaving(true);

      await updateStory(story);

      alert("Story saved ❤️");
    } catch (error) {
      console.error(error);
      alert("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  // const removePhoto = (index: number) => {
  //   setStory((prev) => ({
  //     ...prev,
  //     photos:
  //       prev.photos?.filter((_, i) => i !== index) ??
  //       [],
  //   }));
  // };

// const handlePhotoUpload = async (
//   file: File
// ) => {
//   try {
//     const url = await uploadImage(file);

//     setStory((prev) => ({
//       ...prev,
//       photos: [
//         ...(prev.photos ?? []),
//         url,
//       ],
//     }));
//   } catch (error) {
//     console.error(error);
//     alert("Failed to upload image");
//   }
// };

  if (!authenticated) {
    return (
      <AdminLogin
        onSuccess={() => setAuthenticated(true)}
      />
    );
  }

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <main className="min-h-screen bg-[#f8f5ee] pb-32">
      <div className="mx-auto max-w-xl px-5 py-8">

        <AdminHeader
          onLogout={() => {
            localStorage.removeItem(
              "story_admin_authenticated"
            );

            window.location.reload();
          }}
        />

        <div className="space-y-5">

          <StorySectionCard title="Hero Section">
            <TextInput
              label="Title"
              value={story.title}
              onChange={(value) =>
                setStory({
                  ...story,
                  title: value,
                })
              }
            />

            <div className="mt-5">
              <TextInput
                label="Subtitle"
                value={story.subtitle}
                onChange={(value) =>
                  setStory({
                    ...story,
                    subtitle: value,
                  })
                }
              />
            </div>
          </StorySectionCard>

          <StorySectionCard title="Letter Section">
            <TextAreaInput
              label="Letter"
              value={story.letter}
              rows={12}
              onChange={(value) =>
                setStory({
                  ...story,
                  letter: value,
                })
              }
            />

            <div className="mt-5">
              <TextInput
                label="Quote"
                value={story.quote ?? ""}
                onChange={(value) =>
                  setStory({
                    ...story,
                    quote: value,
                  })
                }
              />
            </div>
          </StorySectionCard>

          {/* <StorySectionCard title="Media Section">
            <PhotoUploadSection
              photos={story.photos ?? []}
              onUpload={handlePhotoUpload}
              onRemove={removePhoto}
            />

            <div className="mt-6">
              <TextInput
                label="Music URL"
                value={story.musicUrl ?? ""}
                onChange={(value) =>
                  setStory({
                    ...story,
                    musicUrl: value,
                  })
                }
              />
            </div>
          </StorySectionCard> */}

          <StorySectionCard title="Secret Section">
            <TextAreaInput
              label="Secret Message"
              value={story.secretMessage ?? ""}
              rows={5}
              onChange={(value) =>
                setStory({
                  ...story,
                  secretMessage: value,
                })
              }
            />
          </StorySectionCard>

        </div>
      </div>

      <SaveButton
        saving={saving}
        onClick={saveStory}
      />
    </main>
  );
};

export default AdminPage;