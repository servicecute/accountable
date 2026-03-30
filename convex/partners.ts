import { mutation, query } from './_generated/server'
import { v } from 'convex/values'

export const list = query({
  args: {},
  handler: async (ctx) => {
    return ctx.db.query('partners').collect()
  },
})

export const add = mutation({
  args: { name: v.string(), email: v.string(), added: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('partners')
      .withIndex('by_email', (q) => q.eq('email', args.email))
      .first()
    if (existing) throw new Error('Already added')
    return ctx.db.insert('partners', args)
  },
})

export const remove = mutation({
  args: { id: v.id('partners') },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id)
  },
})
