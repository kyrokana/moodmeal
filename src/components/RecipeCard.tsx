import type { Recipe } from '../data/seed'

type RecipeCardProps = {
  recipe: Recipe
  onSelect: (recipe: Recipe) => void
}

export function RecipeCard({ recipe, onSelect }: RecipeCardProps) {
  return (
    <article>
      <button
        type="button"
        onClick={() => onSelect(recipe)}
        className="group block w-full cursor-pointer bg-cream-dark p-4 text-left transition-colors hover:bg-sage-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink active:translate-y-0.5 sm:p-6"
      >
        <div className="overflow-hidden bg-sage-light">
          <img
            className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            src={`https://img.youtube.com/vi/${recipe.youtubeVideoId}/hqdefault.jpg`}
            alt=""
          />
        </div>
        <div className="pt-6">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-terracotta">
            {recipe.cookTimeMinutes} minute cook
          </p>
          <h3 className="mt-3 font-display text-3xl leading-none sm:text-4xl">{recipe.title}</h3>
          <p className="mt-4 max-w-sm text-base leading-6 text-ink/75">{recipe.shortDescription}</p>
          <span className="mt-6 block text-sm font-semibold uppercase tracking-[0.12em] text-ink/75">
            View recipe
          </span>
        </div>
      </button>
    </article>
  )
}
