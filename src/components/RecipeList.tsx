import { RecipeCard } from './RecipeCard'
import { EmptyRecipeList } from './EmptyRecipeList'
import type { Mood, Recipe } from '../data/seed'

type RecipeListProps = {
  mood: Mood
  recipes: Recipe[]
  onBack: () => void
  onSelectRecipe: (recipe: Recipe) => void
}

export function RecipeList({ mood, recipes, onBack, onSelectRecipe }: RecipeListProps) {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-6xl px-6 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
        <header className="border-b border-ink/15 pb-8 sm:pb-12">
          <button
            type="button"
            onClick={onBack}
            className="text-sm font-semibold uppercase tracking-[0.16em] text-terracotta underline decoration-terracotta/40 underline-offset-4 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            Choose another mood
          </button>
          <p className="mt-12 text-sm font-semibold uppercase tracking-[0.16em] text-terracotta">MoodMeal</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.92] sm:text-7xl lg:text-8xl">
            Made for a {mood.name.toLowerCase()} kind of day.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink/75 sm:text-lg">
            A short list of dishes chosen to match your mood.
          </p>
        </header>

        <section className="py-12 sm:py-16" aria-labelledby="recipes-heading">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="recipes-heading" className="font-display text-3xl sm:text-4xl">Recipes to consider</h2>
            <p className="text-sm text-ink/60">{recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'}</p>
          </div>

          {recipes.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
              {recipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} onSelect={onSelectRecipe} />)}
            </div>
          ) : (
            <EmptyRecipeList moodName={mood.name} onBack={onBack} />
          )}
        </section>
      </div>
    </main>
  )
}
