import { mutation, query } from './_generated/server'
import { v } from 'convex/values'

export const list = query({
  args: {},
  handler: async (ctx) => {
    return ctx.db.query('weeklyReviews').order('desc').take(10)
  },
})

export const add = mutation({
  args: { date: v.string(), prompt: v.string(), text: v.string() },
  handler: async (ctx, args) => {
    return ctx.db.insert('weeklyReviews', args)
  },
})
