import type { Recipe } from '../data/seed'

type RecipeDetailProps = {
  recipe: Recipe
  onBack: () => void
}

export function RecipeDetail({ recipe, onBack }: RecipeDetailProps) {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-6xl px-6 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
        <header className="border-b border-ink/15 pb-8 sm:pb-12">
          <button
            type="button"
            onClick={onBack}
            className="text-sm font-semibold uppercase tracking-[0.16em] text-terracotta underline decoration-terracotta/40 underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            Back to recipes
          </button>
          <p className="mt-12 text-sm font-semibold uppercase tracking-[0.16em] text-terracotta">MoodMeal</p>
          <h1 className="mt-4 max-w-4xl break-words font-display text-5xl leading-[0.92] sm:text-7xl lg:text-8xl">{recipe.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-ink/75 sm:text-lg">{recipe.shortDescription}</p>
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4 text-sm font-semibold uppercase tracking-[0.12em] text-ink/75">
            <div>
              <dt className="text-ink/55">Cook time</dt>
              <dd className="mt-2 text-ink">{recipe.cookTimeMinutes} minutes</dd>
            </div>
            <div>
              <dt className="text-ink/55">Serves</dt>
              <dd className="mt-2 text-ink">{recipe.servings}</dd>
            </div>
          </dl>
        </header>

        <div className="grid min-w-0 gap-12 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] lg:gap-16 lg:py-16">
          <section className="min-w-0" aria-labelledby="ingredients-heading">
            <h2 id="ingredients-heading" className="font-display text-4xl">Ingredients</h2>
            <ul className="mt-8 space-y-4 text-base leading-6 sm:text-lg">
              {recipe.ingredients.map((ingredient) => (
                <li key={ingredient.name} className="border-b border-ink/15 pb-4">
                  <span className="font-semibold">{ingredient.amount} {ingredient.unit}</span> {ingredient.name}
                </li>
              ))}
            </ul>
          </section>

          <section className="min-w-0" aria-labelledby="method-heading">
            <h2 id="method-heading" className="font-display text-4xl">Method</h2>
            <ol className="mt-8 space-y-8">
              {recipe.steps.map((step, index) => (
                <li key={step} className="grid grid-cols-[32px_1fr] gap-4 sm:grid-cols-[40px_1fr] sm:gap-6">
                  <span className="font-display text-2xl text-terracotta">{String(index + 1).padStart(2, '0')}</span>
                  <p className="pt-1 text-base leading-7 sm:text-lg">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="border-t border-ink/15 py-12 sm:py-16" aria-labelledby="video-heading">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-terracotta">Cook along</p>
            <h2 id="video-heading" className="mt-4 font-display text-4xl sm:text-5xl">See it come together</h2>
          </div>
          <div className="mt-8 aspect-video overflow-hidden bg-ink">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${recipe.youtubeVideoId}`}
              title={`${recipe.title} video tutorial`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </section>
      </div>
    </main>
  )
}
