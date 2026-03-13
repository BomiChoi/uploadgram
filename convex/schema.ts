import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  posts: defineTable({
    content: v.string(),
    author: v.string(),
    storageId: v.optional(v.id("_storage")),
  }),
});
