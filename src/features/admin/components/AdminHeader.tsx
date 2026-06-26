type Tab = "write" | "preview";

interface Props {
  tab: Tab;
  onTabChange: (tab: Tab) => void;
  onLogout: () => void;
}

const AdminHeader = ({ tab, onTabChange, onLogout }: Props) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-paper-border)] bg-[var(--color-paper)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-col items-stretch gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
        <div>
          <h1 className="font-display text-3xl leading-none text-[var(--color-ink)]">
            Write a Letter
          </h1>
          <p className="font-body text-xs italic text-[var(--color-ink-muted)]">
            Pour your heart onto the page
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="grid flex-1 grid-cols-2 rounded-lg border border-[var(--color-paper-border)] bg-[var(--color-paper-warm)] p-0.5 sm:flex-none">
            <button
              type="button"
              onClick={() => onTabChange("write")}
              className={`rounded-md px-3 py-1.5 font-ui text-xs font-medium transition-colors ${
                tab === "write"
                  ? "bg-[var(--color-paper)] text-[var(--color-ink)] shadow-sm"
                  : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              Write
            </button>
            <button
              type="button"
              onClick={() => onTabChange("preview")}
              className={`rounded-md px-3 py-1.5 font-ui text-xs font-medium transition-colors ${
                tab === "preview"
                  ? "bg-[var(--color-paper)] text-[var(--color-ink)] shadow-sm"
                  : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              Preview
            </button>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="rounded-lg border border-[var(--color-paper-border)] px-3 py-1.5 font-ui text-xs text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-paper-warm)] hover:text-[var(--color-ink)]"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
