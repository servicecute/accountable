import { mutation, query } from './_generated/server'
import { v } from 'convex/values'

export const list = query({
  args: {},
  handler: async (ctx) => {
    return ctx.db.query('commitments').filter((q) => q.neq(q.field('archived'), true)).collect()
  },
})

export const add = mutation({
  args: {
    title: v.string(),
    category: v.union(
      v.literal('habit'), v.literal('health'), v.literal('work'),
      v.literal('mind'), v.literal('fitness'), v.literal('learning'),
    ),
    frequency: v.union(v.literal('daily'), v.literal('weekdays'), v.literal('weekly')),
    difficulty: v.union(v.literal('easy'), v.literal('medium'), v.literal('hard')),
    reminder: v.optional(v.string()),
    why: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return ctx.db.insert('commitments', { ...args, archived: false })
  },
})

export const remove = mutation({
  args: { id: v.id('commitments') },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id)
  },
})
