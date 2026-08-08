import { useEffect, useState } from 'react'
import { LoadingScreen } from './components/LoadingScreen'
import { MoodCard } from './components/MoodCard'
import { RecipeDetail } from './components/RecipeDetail'
import { RecipeList } from './components/RecipeList'
import { moods, recipes, type Mood, type Recipe } from './data/seed'

function App() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null)
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 400)
    return () => window.clearTimeout(timer)
  }, [])

  function selectMood(mood: Mood) {
    setSelectedMood(mood)
  }

  function returnToMoodSelect() {
    setSelectedRecipe(null)
    setSelectedMood(null)
  }

  if (isLoading) {
    return <LoadingScreen />
  }

  if (selectedRecipe) {
    return <RecipeDetail recipe={selectedRecipe} onBack={() => setSelectedRecipe(null)} />
  }

  if (selectedMood) {
    return (
      <RecipeList
        mood={selectedMood}
        recipes={recipes.filter((recipe) => recipe.moodIds.includes(selectedMood.id))}
        onBack={returnToMoodSelect}
        onSelectRecipe={setSelectedRecipe}
      />
    )
  }

  return (
    <main className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-6xl px-6 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
        <header className="border-b border-ink/15 pb-8 sm:pb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-terracotta">MoodMeal</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.92] sm:text-7xl lg:text-8xl">
            What would feel good to make?
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink/75 sm:text-lg">
            Start with the feeling. We’ll meet you with something delicious.
          </p>
        </header>

        <section className="py-12 sm:py-16" aria-labelledby="mood-heading">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="mood-heading" className="font-display text-3xl sm:text-4xl">Pick a mood</h2>
            <p className="text-sm text-ink/60">{moods.length} ways in</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
            {moods.map((mood) => <MoodCard key={mood.id} mood={mood} onSelect={selectMood} />)}
          </div>
        </section>

      </div>
    </main>
  )
}

export default App
