import type { StoryContent } from "../types/story";

interface LetterPaperProps {
  story: StoryContent;
  mode?: "view" | "edit";
  onChange?: (field: keyof StoryContent, value: string) => void;
  className?: string;
}

const inputClass =
  "w-full bg-transparent outline-none transition-colors placeholder:text-[color:rgba(95,116,100,0.55)] focus:ring-0 border-b border-transparent focus:border-[var(--color-paper-border)]";

const safe = (value: string | undefined) => value ?? "";

const fieldHasValue = (value: string | undefined) => safe(value).trim().length > 0;

const LetterPaper = ({
  story,
  mode = "view",
  onChange,
  className = "",
}: LetterPaperProps) => {
  const isEdit = mode === "edit";

  const renderField = (
    field: keyof StoryContent,
    value: string | undefined,
    className: string,
    placeholder: string,
    multiline = false
  ) => {
    const text = safe(value);

    if (isEdit && onChange) {
      if (multiline) {
        return (
          <textarea
            value={text}
            onChange={(e) => onChange(field, e.target.value)}
            placeholder={placeholder}
            rows={12}
            className={`${inputClass} ${className} resize-none leading-10`}
          />
        );
      }
      return (
        <input
          type="text"
          value={text}
          onChange={(e) => onChange(field, e.target.value)}
          placeholder={placeholder}
          className={`${inputClass} ${className}`}
        />
      );
    }

    if (!text.trim()) return null;

    if (multiline) {
      return (
        <div className={`whitespace-pre-wrap break-words ${className}`}>
          {text}
        </div>
      );
    }

    return <span className={className}>{text}</span>;
  };

  const toName = safe(story.toName);
  const opening = safe(story.opening) || (isEdit ? "Dear" : "");
  const hasSalutation =
    toName.trim().length > 0 || opening.trim().length > 0;
  const showSalutation = isEdit || hasSalutation;
  const hasMeta = isEdit || fieldHasValue(story.dateLine) || fieldHasValue(story.toName);
  const fromName = safe(story.fromName);

  return (
    <article
      className={`letter-paper relative overflow-hidden ${className}`}
    >
      <div className="letter-paper__texture" aria-hidden />
      <div className="letter-paper__lines" aria-hidden />
      <div className="letter-paper__fold letter-paper__fold--top" aria-hidden />
      <div className="letter-paper__fold letter-paper__fold--side" aria-hidden />
      <div className="letter-paper__pressed-flower" aria-hidden>
        <span />
      </div>

      <div className="relative z-10 px-5 py-8 sm:px-12 sm:py-12">
        {(isEdit || story.title) && (
          <header className="text-center">
            {/* <div className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-[var(--color-paper-border)] bg-[var(--color-paper-warm)]/80 px-3 py-1 font-ui text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-ink-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-seal)]" />
              Keepsake letter
            </div> */}
            {renderField(
              "title",
              story.title,
              "font-display text-center text-5xl text-[var(--color-ink)] sm:text-6xl",
              "Your letter's title…"
            )}
            {(isEdit || story.subtitle) && (
              <div className="mt-2">
                {renderField(
                  "subtitle",
                  story.subtitle,
                  "font-body text-center text-base italic text-[var(--color-ink-muted)]",
                  "A subtitle or occasion…"
                )}
              </div>
            )}
          </header>
        )}

        {hasMeta && (
          <div className="mt-8 grid gap-4 border-y border-dashed border-[var(--color-paper-border)]/80 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="font-ui text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-ink-muted)]">
              {isEdit || story.toName ? (
                <>
                  For{" "}
                  {renderField(
                    "toName",
                    story.toName,
                    "font-body text-base normal-case tracking-normal text-[var(--color-ink)]",
                    "their name"
                  )}
                </>
              ) : null}
            </div>
            <div className="flex justify-start sm:justify-end">
              {renderField(
                "dateLine",
                story.dateLine,
                "font-body text-left text-sm italic text-[var(--color-ink-muted)] sm:text-right",
                "Date or place…"
              )}
            </div>
          </div>
        )}

        {showSalutation && (
          <p className="font-body mt-8 text-xl text-[var(--color-ink)]">
            {isEdit ? (
              <>
                {renderField(
                  "opening",
                  story.opening,
                  "inline w-auto max-w-[8rem] font-body text-xl text-[var(--color-ink)]",
                  "Dear"
                )}
                {", "}
                <span className="text-[var(--color-ink-muted)]">
                  {toName.trim() || "their name"}
                </span>
              </>
            ) : (
              <>
                {opening}
                {toName ? ` ${toName},` : ","}
              </>
            )}
          </p>
        )}

        <div className="font-body mt-6 min-h-[12rem] text-[18px] leading-9 text-[var(--color-ink)] sm:text-[19px] sm:leading-10">
          {isEdit ? (
            renderField(
              "letter",
              story.letter,
              "min-h-[20rem] w-full font-body text-[18px] leading-9 text-[var(--color-ink)] sm:text-[19px] sm:leading-10",
              "Begin your letter here… Take your time. Every word matters.",
              true
            )
          ) : (
            safe(story.letter).trim() && (
              <div className="whitespace-pre-wrap break-words">
                {story.letter}
              </div>
            )
          )}
        </div>

        {(isEdit || story.quote) && (
          <blockquote className="font-body mt-10 rounded-r-lg border-l-2 border-[var(--color-seal)] bg-[var(--color-paper-warm)]/55 px-5 py-4 italic text-[var(--color-ink-muted)]">
            {isEdit ? (
              renderField(
                "quote",
                story.quote ?? "",
                "font-body italic text-[var(--color-ink-muted)]",
                "A quote that captures the feeling…"
              )
            ) : (
              story.quote
            )}
          </blockquote>
        )}

        {(isEdit || safe(story.closing).trim() || safe(story.fromName).trim()) && (
          <footer className="mt-12 flex flex-col items-start gap-3 sm:items-end">
            {(isEdit || safe(story.closing).trim()) && (
              <div>
                {renderField(
                  "closing",
                  story.closing,
                  "font-body text-lg text-[var(--color-ink)]",
                  "Your closing…"
                )}
              </div>
            )}
            {(isEdit || safe(story.fromName).trim()) && (
              <div className="min-w-40 border-t border-[var(--color-paper-border)] pt-2 text-left sm:text-right">
                {renderField(
                  "fromName",
                  story.fromName,
                  "font-display text-4xl text-[var(--color-ink)]",
                  "Sign your name"
                )}
              </div>
            )}
            {!isEdit && fromName.trim() && (
              <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-muted)] opacity-70">
                Written by hand, kept by heart
              </p>
            )}
          </footer>
        )}
      </div>
    </article>
  );
};

export default LetterPaper;
