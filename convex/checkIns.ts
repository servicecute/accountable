import { mutation, query } from './_generated/server'
import { v } from 'convex/values'

export const listByDate = query({
  args: { date: v.string() },
  handler: async (ctx, { date }) => {
    return ctx.db.query('checkIns').withIndex('by_date', (q) => q.eq('date', date)).collect()
  },
})

export const listRange = query({
  args: { startDate: v.string(), endDate: v.string() },
  handler: async (ctx, { startDate, endDate }) => {
    const all = await ctx.db.query('checkIns').collect()
    return all.filter((c) => c.date >= startDate && c.date <= endDate)
  },
})

export const toggle = mutation({
  args: { commitmentId: v.id('commitments'), date: v.string() },
  handler: async (ctx, { commitmentId, date }) => {
    const existing = await ctx.db
      .query('checkIns')
      .withIndex('by_commitment_date', (q) => q.eq('commitmentId', commitmentId).eq('date', date))
      .first()
    if (existing) {
      await ctx.db.delete(existing._id)
    } else {
      await ctx.db.insert('checkIns', { commitmentId, date })
    }
  },
})
