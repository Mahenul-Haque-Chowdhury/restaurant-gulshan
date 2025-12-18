import { z } from "zod";

// Minimal shared schema used by the server storage layer.
// If you later add a real DB schema (Drizzle), you can expand this file.

export const insertUserSchema = z.object({
	username: z.string().min(1),
	password: z.string().min(1),
});

export const userSchema = insertUserSchema.extend({
	id: z.string().min(1),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = z.infer<typeof userSchema>;

