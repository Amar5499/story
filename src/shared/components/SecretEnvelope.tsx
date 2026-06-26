import { useState } from "react";

interface SecretEnvelopeProps {
  message: string;
  hint?: string;
  mode?: "view" | "edit";
  onHintChange?: (hint: string) => void;
  onMessageChange?: (message: string) => void;
}

const SecretEnvelope = ({
  message,
  hint = "Open when you're ready",
  mode = "view",
  onHintChange,
  onMessageChange,
}: SecretEnvelopeProps) => {
  const [open, setOpen] = useState(false);

  if (mode === "edit") {
    return (
      <div className="space-y-4">
        <div className="secret-envelope secret-envelope--closed pointer-events-none">
          <div className="secret-envelope__flap" />
          <div className="secret-envelope__crease" aria-hidden />
          <div className="secret-envelope__body">
            <input
              type="text"
              value={hint}
              onChange={(e) => onHintChange?.(e.target.value)}
              placeholder="Envelope label…"
              className="pointer-events-auto w-full bg-transparent text-center font-body text-sm text-[var(--color-ink-muted)] outline-none placeholder:text-[color:rgba(95,116,100,0.55)]"
            />
          </div>
          <div className="secret-envelope__seal" aria-hidden />
        </div>

        <div className="letter-paper relative overflow-hidden">
          <div className="letter-paper__texture" aria-hidden />
          <div className="relative z-10 p-6">
            <p className="mb-3 font-body text-xs uppercase tracking-widest text-[var(--color-ink-muted)] opacity-70">
              Hidden note inside
            </p>
            <textarea
              value={message}
              onChange={(e) => onMessageChange?.(e.target.value)}
              placeholder="Write something only they should read…"
              rows={5}
              className="w-full resize-none bg-transparent font-body text-[17px] leading-8 text-[var(--color-ink)] outline-none placeholder:text-[color:rgba(95,116,100,0.55)]"
            />
          </div>
        </div>
      </div>
    );
  }

  if (!message.trim()) return null;

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="secret-envelope secret-envelope--closed group w-full cursor-pointer transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
        aria-label="Open secret envelope"
      >
        <div className="secret-envelope__flap transition-transform duration-500 group-hover:-translate-y-1" />
        <div className="secret-envelope__crease" aria-hidden />
        <div className="secret-envelope__body">
          <p className="font-body text-base italic text-[var(--color-ink)]">{hint}</p>
          <p className="mt-1 font-ui text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-ink-muted)] opacity-70">
            Tap to open
          </p>
        </div>
        <div className="secret-envelope__seal" aria-hidden />
      </button>
    );
  }

  return (
    <div className="animate-letter-reveal space-y-3">
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-ink-muted)] underline-offset-4 hover:text-[var(--color-ink)] hover:underline"
      >
        ←
      </button>

      <article className="letter-paper relative overflow-hidden">
        <div className="letter-paper__texture" aria-hidden />
        <div className="letter-paper__pressed-flower letter-paper__pressed-flower--small" aria-hidden>
          <span />
        </div>
        <div className="relative z-10 px-5 py-7 sm:px-8 sm:py-8">
          <p className="mb-4 font-body text-xs uppercase tracking-widest text-[var(--color-accent)] opacity-70">
            For your eyes only
          </p>
          <div className="font-body whitespace-pre-wrap break-words text-[17px] leading-8 text-[var(--color-ink)]">
            {message}
          </div>
        </div>
      </article>
    </div>
  );
};

export default SecretEnvelope;
