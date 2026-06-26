interface Props {
  saving: boolean;
  saved: boolean;
  error: boolean;
  onClick: () => void;
}

const SaveButton = ({ saving, saved, error, onClick }: Props) => {
  const label = saving
    ? "Sealing letter…"
    : saved
      ? "Letter saved"
      : error
        ? "Save failed"
        : "Seal & send";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--color-paper-border)] bg-[var(--color-paper)]/95 p-4 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center gap-3">
        <button
          type="button"
          onClick={onClick}
          disabled={saving}
          className={`flex-1 rounded-lg py-3.5 font-ui text-sm font-medium text-white shadow-lg transition-all active:scale-[0.98] disabled:opacity-50 ${
            error
              ? "bg-red-700 hover:bg-red-800"
              : saved
              ? "bg-emerald-700"
              : "bg-[var(--color-accent)] hover:bg-[var(--color-ink)]"
          }`}
        >
          {saved && (
            <span className="mr-2 inline-block">✓</span>
          )}
          {label}
        </button>
      </div>
    </div>
  );
};

export default SaveButton;
