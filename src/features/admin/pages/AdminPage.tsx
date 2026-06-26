import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";

import AdminLogin from "../components/AdminLogin";
import AdminHeader from "../components/AdminHeader";
import LoadingScreen from "../components/LoadingScreen";
import SaveButton from "../components/SaveButton";

import { getStoryContent } from "../../viewer/services/storyService";
import { updateStory } from "../services/updateStoryService";

import LetterPaper from "../../../shared/components/LetterPaper";
import SecretEnvelope from "../../../shared/components/SecretEnvelope";

import {
  emptyStory,
  normalizeStory,
  type StoryContent,
} from "../../../shared/types/story";

type Tab = "write" | "preview";

const countWords = (text: string) =>
  text.trim().split(/\s+/).filter(Boolean).length;

const requiredFields: Array<keyof StoryContent> = [
  "title",
  "toName",
  "letter",
  "fromName",
];

const AdminPage = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [tab, setTab] = useState<Tab>("write");

  const [authenticated, setAuthenticated] = useState(
    localStorage.getItem("story_admin_authenticated") === "true"
  );

  const [story, setStory] = useState<StoryContent>(emptyStory());
  const wordCount = countWords(story.letter);
  const readTime = Math.max(1, Math.ceil(wordCount / 180));
  const completedFields = requiredFields.filter((field) =>
    String(story[field] ?? "").trim()
  ).length;
  const completion = Math.round((completedFields / requiredFields.length) * 100);

  useEffect(() => {
    getStoryContent()
      .then((data) => {
        if (data) {
          setStory(normalizeStory(data));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const updateField = useCallback(
    (field: keyof StoryContent, value: string) => {
      setStory((prev) => ({ ...prev, [field]: value }));
      setSaved(false);
    },
    []
  );

  const saveStory = async () => {
    try {
      setSaving(true);
      await updateStory(story);
      setSaved(true);
      setSaveError(false);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error(error);
      setSaveError(true);
      setTimeout(() => setSaveError(false), 4000);
    } finally {
      setSaving(false);
    }
  };

  if (!authenticated) {
    return <AdminLogin onSuccess={() => setAuthenticated(true)} />;
  }

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <main className="desk-surface min-h-screen pb-28">
      <AdminHeader
        tab={tab}
        onTabChange={setTab}
        onLogout={() => {
          localStorage.removeItem("story_admin_authenticated");
          window.location.reload();
        }}
      />

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <section className="mb-6 grid gap-4 lg:grid-cols-[1fr_18rem] lg:items-stretch">
          <div className="writer-panel overflow-hidden rounded-lg border border-[var(--color-paper-border)] bg-[var(--color-paper)]/86 p-5">
            <p className="font-ui text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--color-ink-muted)]">
              Private writing desk
            </p>
            <h2 className="mt-2 font-display text-4xl leading-none text-[var(--color-ink)]">
              Make it feel like the moment only you both remember.
            </h2>
            <p className="mt-3 max-w-2xl font-body text-base italic text-[var(--color-ink-muted)]">
              Write slowly. Use names, places, tiny details, and the sentence
              you would say if they were right in front of you.
            </p>
          </div>

          <aside className="writer-panel rounded-lg border border-[var(--color-paper-border)] bg-[var(--color-paper)]/86 p-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-ui text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-ink-muted)]">
                  Letter pulse
                </p>
                <p className="mt-2 font-display text-5xl leading-none text-[var(--color-ink)]">
                  {completion}%
                </p>
              </div>
              <div className="text-right font-ui text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
                <p>{wordCount} words</p>
                <p>{readTime} min read</p>
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--color-paper-warm)]">
              <div
                className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>
          </aside>
        </section>

        {tab === "write" ? (
          <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
            <LetterPaper
              story={story}
              mode="edit"
              onChange={updateField}
            />

            <div className="space-y-4 lg:sticky lg:top-28">
              <section className="writer-panel rounded-lg border border-[var(--color-paper-border)] bg-[var(--color-paper)]/86 p-5 backdrop-blur-sm">
                <h2 className="font-display text-3xl leading-none text-[var(--color-ink)]">
                  Secret Envelope
                </h2>
                <p className="mb-4 mt-2 font-body text-sm italic text-[var(--color-ink-muted)]">
                  A hidden note they can open after the main letter has landed.
                </p>
                <SecretEnvelope
                  message={story.secretMessage ?? ""}
                  hint={story.envelopeHint}
                  mode="edit"
                  onHintChange={(v) => updateField("envelopeHint", v)}
                  onMessageChange={(v) => updateField("secretMessage", v)}
                />
              </section>

              <section className="writer-panel rounded-lg border border-[var(--color-paper-border)] bg-[var(--color-paper)]/86 p-5">
                <h2 className="font-display text-3xl leading-none text-[var(--color-ink)]">
                  Little truths
                </h2>
                <ul className="mt-4 space-y-3 font-body text-sm italic text-[var(--color-ink-muted)]">
                  <li>Use one memory only the two of you understand.</li>
                  <li>Let the ending sound like your real voice.</li>
                  <li>A small imperfect line usually feels more alive.</li>
                </ul>
              </section>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-lg border border-dashed border-[var(--color-paper-border)] bg-[var(--color-paper)]/50 px-4 py-3 text-center">
              <p className="font-body text-sm italic text-[var(--color-ink-muted)]">
                This is how your letter will appear
              </p>
              <Link
                to="/"
                className="mt-1 inline-block font-ui text-xs text-[var(--color-accent)] underline-offset-2 hover:underline"
              >
                Open live page →
              </Link>
            </div>

            <LetterPaper story={story} mode="view" />

            {story.secretMessage?.trim() && (
              <SecretEnvelope
                message={story.secretMessage}
                hint={story.envelopeHint}
              />
            )}
          </div>
        )}
      </div>

      <SaveButton
        saving={saving}
        saved={saved}
        error={saveError}
        onClick={saveStory}
      />
    </main>
  );
};

export default AdminPage;
