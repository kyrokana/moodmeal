import type { Mood } from '../data/seed'

type MoodCardProps = {
  mood: Mood
  onSelect: (mood: Mood) => void
}

const accentClasses = {
  terracotta: 'bg-terracotta-light text-terracotta hover:bg-terracotta hover:text-cream focus-visible:bg-terracotta focus-visible:text-cream',
  sage: 'bg-sage-light text-sage-dark hover:bg-sage hover:text-ink focus-visible:bg-sage focus-visible:text-ink',
  mustard: 'bg-mustard-light text-mustard-dark hover:bg-mustard hover:text-ink focus-visible:bg-mustard focus-visible:text-ink',
} as const

const accentByMoodId: Record<string, keyof typeof accentClasses> = {
  happy: 'mustard',
  sad: 'terracotta',
  stressed: 'sage',
  tired: 'sage',
  celebratory: 'mustard',
  comfort: 'terracotta',
}

export function MoodCard({ mood, onSelect }: MoodCardProps) {
  return (
    <button
      type="button"
      className={`group block min-h-56 w-full cursor-pointer rounded-sm p-6 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink active:translate-y-0.5 sm:p-8 ${accentClasses[accentByMoodId[mood.id] ?? 'sage']}`}
      onClick={() => onSelect(mood)}
    >
      <span className="mb-12 block h-px w-12 bg-current opacity-50 transition-all duration-200 group-hover:w-20" />
      <h2 className="font-display text-4xl leading-none sm:text-5xl">{mood.name}</h2>
      <p className="mt-4 max-w-xs text-base leading-6">{mood.shortDescription}</p>
      <span className="mt-8 block text-sm font-semibold uppercase tracking-[0.12em]">Choose this mood</span>
    </button>
  )
}
