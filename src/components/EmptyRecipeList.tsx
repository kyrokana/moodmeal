type EmptyRecipeListProps = {
  moodName: string
  onBack: () => void
}

export function EmptyRecipeList({ moodName, onBack }: EmptyRecipeListProps) {
  return (
    <div className="mt-8 max-w-xl bg-sage-light p-6 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sage-dark">{moodName}</p>
      <h3 className="mt-4 font-display text-3xl">Nothing here just yet.</h3>
      <p className="mt-4 text-base leading-7 text-ink/75">
        We are still gathering recipes for this mood. Try another feeling for now.
      </p>
      <button
        type="button"
        onClick={onBack}
        className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-sage-dark underline decoration-sage-dark/40 underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        Choose another mood
      </button>
    </div>
  )
}
