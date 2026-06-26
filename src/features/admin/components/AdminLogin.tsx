import { useState } from "react";

interface Props {
  onSuccess: () => void;
}

const AdminLogin = ({ onSuccess }: Props) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const login = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (password === import.meta.env.VITE_ADMIN_PASSWORD) {
      localStorage.setItem("story_admin_authenticated", "true");
      onSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-paper-bg)] px-6">
      <div className="w-full max-w-md animate-fade-up">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-paper-border)] bg-[var(--color-paper)] shadow-lg">
            <span className="font-display text-3xl text-[var(--color-seal)]">
              ✉
            </span>
          </div>
          <h1 className="font-display text-4xl text-[var(--color-ink)]">
            Your Writing Desk
          </h1>
          <p className="mt-2 font-body italic text-[var(--color-ink-muted)]">
            Enter your password to begin
          </p>
        </div>

        <form
          onSubmit={login}
          className="letter-paper relative overflow-hidden p-8"
        >
          <div className="letter-paper__texture" aria-hidden />

          <div className="relative z-10">
            <label
              htmlFor="password"
              className="font-ui text-xs font-medium tracking-wide text-[var(--color-ink-muted)] uppercase"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              className="mt-3 w-full border-b border-[var(--color-paper-border)] bg-transparent pb-2 font-body text-lg text-[var(--color-ink)] outline-none focus:border-[var(--color-accent)]"
              autoFocus
            />

            {error && (
              <p className="mt-2 font-body text-sm text-[var(--color-seal)]">
                That password didn&apos;t work. Try again.
              </p>
            )}

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-[var(--color-accent)] py-3 font-ui text-sm font-medium text-white transition-all hover:bg-[var(--color-ink)] active:scale-[0.98]"
            >
              Open my desk
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default AdminLogin;
