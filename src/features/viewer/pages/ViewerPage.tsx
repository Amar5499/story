import { useEffect, useState } from "react";
import { getStoryContent } from "../services/storyService";
import type { StoryContent } from "../../../shared/types/story";

const ViewerPage = () => {
  const [story, setStory] =
    useState<StoryContent | null>(null);

  const [secretOpen, setSecretOpen] =
    useState(false);

  useEffect(() => {
    getStoryContent().then(setStory);
  }, []);

  if (!story) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#ede4d3]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-stone-300 border-t-stone-700" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#ede4d3] px-4 py-8">
      <div className="mx-auto max-w-md">

        <article
          className="
            relative
            overflow-hidden
            border
            border-[#d8ccb5]
            bg-[#fffdf8]
            p-8
            shadow-[0_12px_40px_rgba(0,0,0,0.12)]
          "
        >
          <div
            className="
              absolute
              inset-0
              opacity-[0.035]
              pointer-events-none
            "
          >
            <div
              className="
                h-full
                w-full
                bg-[linear-gradient(to_bottom,transparent_39px,#cfc5b3_40px)]
                bg-[length:100%_40px]
              "
            />
          </div>

          <div className="relative z-10">

            {story.title && (
              <h1
                className="
                  text-5xl
                  text-stone-800
                  break-words
                "
                style={{
                  fontFamily:
                    "'Caveat', 'Brush Script MT', cursive",
                }}
              >
                {story.title}
              </h1>
            )}

            {story.subtitle && (
              <p
                className="
                  mt-3
                  text-stone-500
                  italic
                "
              >
                {story.subtitle}
              </p>
            )}

            <div
              className="
                mt-10
                whitespace-pre-wrap
                break-words
                text-[18px]
                leading-10
                text-stone-700
              "
              style={{
                fontFamily:
                  "'Georgia', serif",
              }}
            >
              {story.letter}
            </div>

            {story.quote && (
              <blockquote
                className="
                  mt-10
                  border-l-2
                  border-stone-300
                  pl-4
                  italic
                  text-stone-500
                "
              >
                {story.quote}
              </blockquote>
            )}
          </div>
        </article>

        {story.secretMessage && (
          <div className="mt-6">

            {!secretOpen ? (
              <button
                onClick={() =>
                  setSecretOpen(true)
                }
                className="
                  relative
                  block
                  h-28
                  w-full
                  overflow-hidden
                  border
                  border-[#d8ccb5]
                  bg-[#fffdf8]
                  shadow-[0_8px_30px_rgba(0,0,0,0.08)]
                "
              >
                <div
                  className="
                    absolute
                    left-0
                    right-0
                    top-0
                    h-0
                    border-l-[200px]
                    border-r-[200px]
                    border-t-[70px]
                    border-l-transparent
                    border-r-transparent
                    border-t-[#e8ddca]
                  "
                />
              </button>
            ) : (
              <article
                className="
                  border
                  border-[#d8ccb5]
                  bg-[#fffdf8]
                  p-8
                  shadow-[0_12px_40px_rgba(0,0,0,0.12)]
                "
              >
                <div
                  className="
                    whitespace-pre-wrap
                    break-words
                    text-[18px]
                    leading-10
                    text-stone-700
                  "
                  style={{
                    fontFamily:
                      "'Georgia', serif",
                  }}
                >
                  {story.secretMessage}
                </div>
              </article>
            )}

          </div>
        )}

      </div>
    </main>
  );
};

export default ViewerPage;