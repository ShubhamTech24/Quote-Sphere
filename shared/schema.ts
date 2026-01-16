import { z } from "zod";

export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  username: z.string(),
  password: z.string(),
  name: z.string().optional(),
  avatar: z.string().optional(),
  createdAt: z.string(),
});

export type User = z.infer<typeof userSchema>;

export const insertUserSchema = userSchema.omit({ id: true, createdAt: true });
export type InsertUser = z.infer<typeof insertUserSchema>;

export const quoteSchema = z.object({
  id: z.string(),
  text: z.string(),
  author: z.string(),
  category: z.enum(["motivation", "love", "success", "wisdom", "humor"]),
});

export type Quote = z.infer<typeof quoteSchema>;

export const collectionSchema = z.object({
  id: z.string(),
  name: z.string(),
  quoteIds: z.array(z.string()),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Collection = z.infer<typeof collectionSchema>;

export const userSettingsSchema = z.object({
  theme: z.enum(["light", "dark", "system"]).default("system"),
  accentColor: z.enum(["gold", "rose", "emerald"]).default("gold"),
  fontSize: z.enum(["small", "medium", "large"]).default("medium"),
  notificationTime: z.string().optional(),
  notificationsEnabled: z.boolean().default(false),
});

export type UserSettings = z.infer<typeof userSettingsSchema>;
