export interface StoryContent {
  title: string;
  subtitle: string;
  toName: string;
  fromName: string;
  dateLine: string;
  opening: string;
  closing: string;
  letter: string;
  quote?: string;
  secretMessage?: string;
  envelopeHint?: string;
  musicUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const emptyStory = (): StoryContent => ({
  title: "",
  subtitle: "",
  toName: "",
  fromName: "",
  dateLine: "",
  opening: "Dear",
  closing: "With love,",
  letter: "",
  quote: "",
  secretMessage: "",
  envelopeHint: "Open when you're ready",
  musicUrl: "",
});

/** Safely merge Firestore data with defaults — handles old documents missing new fields. */
export const normalizeStory = (
  data: Partial<StoryContent> | null | undefined
): StoryContent => {
  if (!data) return emptyStory();

  return {
    ...emptyStory(),
    ...data,
    title: data.title ?? "",
    subtitle: data.subtitle ?? "",
    toName: data.toName ?? "",
    fromName: data.fromName ?? "",
    dateLine: data.dateLine ?? "",
    opening: data.opening ?? "",
    closing: data.closing ?? "",
    letter: data.letter ?? "",
    quote: data.quote ?? "",
    secretMessage: data.secretMessage ?? "",
    envelopeHint: data.envelopeHint ?? "Open when you're ready",
    musicUrl: data.musicUrl ?? "",
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
};

const str = (value: string | undefined) => (value ?? "").trim();

export const hasStoryContent = (story: StoryContent): boolean =>
  [
    story.title,
    story.subtitle,
    story.letter,
    story.quote,
    story.secretMessage,
    story.toName,
    story.fromName,
    story.dateLine,
  ].some((field) => str(field).length > 0);
