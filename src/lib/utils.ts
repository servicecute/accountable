import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function today() {
  return new Date().toISOString().slice(0, 10)
}

export function dateRange(days: number): string[] {
  const dates: string[] = []
  const now = new Date()
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    dates.push(d.toISOString().slice(0, 10))
  }
  return dates
}

export function formatDate(dateStr: string) {
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short',
  })
}

export function greet() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning.' : h < 17 ? 'Good afternoon.' : 'Good evening.'
}

export const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  health: { bg: 'bg-[var(--gd)]', text: 'text-[var(--gr)]' },
  work: { bg: 'bg-[var(--bd)]', text: 'text-[var(--bl)]' },
  mind: { bg: 'bg-[var(--ac2)]', text: 'text-[var(--ac)]' },
  habit: { bg: 'bg-[var(--ad)]', text: 'text-[var(--am)]' },
  fitness: { bg: 'bg-[var(--gd)]', text: 'text-[var(--gr)]' },
  learning: { bg: 'bg-[var(--bd)]', text: 'text-[var(--bl)]' },
}

export const TEMPLATES = [
  { title: '30 mins movement', category: 'fitness', frequency: 'daily', difficulty: 'medium', why: 'Energy and clarity every day.' },
  { title: '1 hr deep work block', category: 'work', frequency: 'weekdays', difficulty: 'hard', why: 'My best work needs uninterrupted time.' },
  { title: 'Read 20 mins before bed', category: 'mind', frequency: 'daily', difficulty: 'easy', why: 'Wind down, stay curious.' },
  { title: 'Drink 2L of water', category: 'health', frequency: 'daily', difficulty: 'easy', why: 'Hydration affects everything.' },
  { title: '10 min meditation', category: 'mind', frequency: 'daily', difficulty: 'easy', why: 'Calm the noise.' },
  { title: 'No phone first 30 mins', category: 'habit', frequency: 'daily', difficulty: 'medium', why: 'Own my morning.' },
  { title: 'Journal 5 mins', category: 'mind', frequency: 'daily', difficulty: 'easy', why: 'Process thoughts before they pile up.' },
  { title: 'Learn something new', category: 'learning', frequency: 'daily', difficulty: 'medium', why: 'Keep the brain growing.' },
] as const

export const REFLECT_PROMPTS = [
  '"What one thing made it harder to show up today?"',
  '"Which commitment felt most meaningful and why?"',
  '"If you could redo one moment today, what would it be?"',
  '"What would tomorrow\'s you thank you for doing today?"',
  '"Where did resistance show up and how did you respond?"',
  '"What did you do well today that you should do more of?"',
  '"What pattern have you noticed in your follow-through lately?"',
]

export const WEEKLY_PROMPTS = [
  '"What habit from this week do you most want to carry into next week?"',
  '"Which day was your strongest and what made it work?"',
  '"What would you do differently next week?"',
  '"Name one thing you\'re proud of from this week."',
]
