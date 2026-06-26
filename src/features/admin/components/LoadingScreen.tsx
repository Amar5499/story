const LoadingScreen = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-paper-bg)]">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-gentle-pulse rounded-full border-2 border-[var(--color-paper-border)] border-t-[var(--color-ink-muted)]" />
        <p className="mt-4 font-body text-sm italic text-[var(--color-ink-muted)]">
          Setting up your desk…
        </p>
      </div>
    </main>
  );
};

export default LoadingScreen;
