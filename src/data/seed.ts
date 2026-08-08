import seedData from './seed.json'

export type Mood = {
  id: string
  name: string
  shortDescription: string
}

export type Ingredient = {
  name: string
  amount: number
  unit?: string
}

export type Recipe = {
  id: string
  title: string
  moodIds: string[]
  shortDescription: string
  cookTimeMinutes: number
  servings: number
  ingredients: Ingredient[]
  steps: string[]
  youtubeVideoId: string
}

export const moods: Mood[] = seedData.moods
export const recipes: Recipe[] = seedData.recipes
