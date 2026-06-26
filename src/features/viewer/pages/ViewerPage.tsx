import { useEffect, useState } from "react";
import { getStoryContent } from "../services/storyService";
import {
  hasStoryContent,
  type StoryContent,
} from "../../../shared/types/story";
import LetterPaper from "../../../shared/components/LetterPaper";
import SecretEnvelope from "../../../shared/components/SecretEnvelope";

type LoadState = "loading" | "ready" | "empty" | "error";

const ViewerPage = () => {
  const [story, setStory] = useState<StoryContent | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    getStoryContent()
      .then((data) => {
        if (!data || !hasStoryContent(data)) {
          setLoadState("empty");
          return;
        }
        setStory(data);
        setLoadState("ready");
      })
      .catch(() => setLoadState("error"));
  }, []);

  if (loadState === "loading") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--color-paper-bg)]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-gentle-pulse rounded-full border-2 border-[var(--color-paper-border)] border-t-[var(--color-ink-muted)]" />
          <p className="mt-4 font-body text-sm italic text-[var(--color-ink-muted)]">
            Unfolding your letter…
          </p>
        </div>
      </main>
    );
  }

  if (loadState === "error") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--color-paper-bg)] px-6">
        <div className="max-w-sm text-center">
          <p className="font-display text-3xl text-[var(--color-ink)]">
            Something went wrong
          </p>
          <p className="mt-3 font-body text-[var(--color-ink-muted)]">
            The letter couldn&apos;t be loaded. Please try again later.
          </p>
        </div>
      </main>
    );
  }

  if (loadState === "empty" || !story) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--color-paper-bg)] px-6">
        <div className="max-w-sm text-center animate-fade-up">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--color-paper-border)] bg-[var(--color-paper)] shadow-lg">
            <span className="font-display text-4xl text-[var(--color-ink-muted)]">
              ✉
            </span>
          </div>
          <p className="font-display text-4xl text-[var(--color-ink)]">
            A letter awaits
          </p>
          <p className="mt-3 font-body italic text-[var(--color-ink-muted)]">
            Nothing has been written yet. Check back soon.
          </p>
        </div>
      </main>
    );
  }

  const recipient = story.toName?.trim() || "you";
  const sender = story.fromName?.trim();
  const hasSecret = Boolean(story.secretMessage?.trim());

  if (!opened) {
    return (
      <main className="romance-scene flex min-h-screen items-center justify-center px-4 py-8">
        <section className="mx-auto w-full max-w-lg animate-fade-up text-center">
          <div className="mb-7">
            <p className="font-ui text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--color-ink-muted)]">
              A letter was left here
            </p>
            <h1 className="mt-3 font-display text-6xl leading-none text-[var(--color-ink)] sm:text-7xl">
              {story.title?.trim() || "For you"}
            </h1>
            {story.subtitle?.trim() && (
              <p className="mx-auto mt-3 max-w-sm font-body text-lg italic text-[var(--color-ink-muted)]">
                {story.subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpened(true)}
            className="love-envelope group mx-auto block w-full max-w-md text-left transition-transform duration-500 hover:-translate-y-1 active:scale-[0.99]"
            aria-label="Open letter"
          >
            <div className="love-envelope__flap" />
            <div className="love-envelope__face">
              <div>
                <p className="font-ui text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--color-ink-muted)]">
                  To
                </p>
                <p className="mt-1 font-display text-5xl text-[var(--color-ink)]">
                  {recipient}
                </p>
              </div>
              <div className="love-envelope__stamp" aria-hidden>
                <span>love</span>
              </div>
              <div className="love-envelope__seal" aria-hidden />
            </div>
          </button>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 font-ui text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
            {story.dateLine?.trim() && <span>{story.dateLine}</span>}
            {sender && <span>From {sender}</span>}
            {hasSecret && <span>Secret note inside</span>}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="romance-scene min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-xl animate-letter-reveal">
       <button
  type="button"
  onClick={() => setOpened(false)}
  className="mb-5 flex items-center gap-2 font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-ink-muted)] underline-offset-4 transition-colors hover:text-[var(--color-ink)] hover:underline"
>
  <span aria-hidden="true" className="text-sm">
    ←
  </span>
</button>

        <LetterPaper story={story} mode="view" />

        {story.secretMessage?.trim() && (
          <div className="mt-8">
            <SecretEnvelope
              message={story.secretMessage}
              hint={story.envelopeHint}
            />
          </div>
        )}

        <footer className="mt-10 text-center">
          <p className="font-body text-xs tracking-widest text-[var(--color-ink-muted)] uppercase opacity-60">
            Keep this somewhere soft
          </p>
        </footer>
      </div>
    </main>
  );
};

export default ViewerPage;
