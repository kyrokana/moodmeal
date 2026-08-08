export function LoadingScreen() {
  return (
    <main className="flex min-h-screen items-center bg-cream px-6 text-ink sm:px-8">
      <div className="mx-auto w-full max-w-6xl border-y border-ink/15 py-12 sm:py-16" role="status" aria-live="polite">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-terracotta">MoodMeal</p>
        <h1 className="mt-4 font-display text-5xl leading-[0.92] sm:text-7xl">Setting the table</h1>
        <p className="mt-6 max-w-md text-base leading-7 text-ink/75 sm:text-lg">
          Gathering a few recipes for the feeling you bring today.
        </p>
      </div>
    </main>
  )
}
