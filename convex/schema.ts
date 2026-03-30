import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  commitments: defineTable({
    title: v.string(),
    category: v.union(
      v.literal('habit'),
      v.literal('health'),
      v.literal('work'),
      v.literal('mind'),
      v.literal('fitness'),
      v.literal('learning'),
    ),
    frequency: v.union(
      v.literal('daily'),
      v.literal('weekdays'),
      v.literal('weekly'),
    ),
    difficulty: v.union(
      v.literal('easy'),
      v.literal('medium'),
      v.literal('hard'),
    ),
    reminder: v.optional(v.string()),
    why: v.optional(v.string()),
    archived: v.optional(v.boolean()),
  }),
  checkIns: defineTable({
    commitmentId: v.id('commitments'),
    date: v.string(), // YYYY-MM-DD
  }).index('by_date', ['date']).index('by_commitment_date', ['commitmentId', 'date']),
  reflections: defineTable({
    date: v.string(),
    prompt: v.string(),
    text: v.string(),
  }).index('by_date', ['date']),
  weeklyReviews: defineTable({
    date: v.string(),
    prompt: v.string(),
    text: v.string(),
  }).index('by_date', ['date']),
  partners: defineTable({
    name: v.string(),
    email: v.string(),
    added: v.string(),
  }).index('by_email', ['email']),
})
