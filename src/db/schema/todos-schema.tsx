import {
  pgTable,
  text,
  varchar,
  boolean,
  uuid,
  timestamp,
} from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

export const todosSchema = pgTable("todos_table", {
  id: uuid().primaryKey().defaultRandom(),
  title: varchar({ length: 500 }).notNull(),
  description: varchar({ length: 1000 }),
  completed: boolean().default(false),
  userId: text().references(() => user.id),

  createdAt: timestamp({ mode: "string", withTimezone: true }).defaultNow(),
  updatedAt: timestamp({ mode: "string", withTimezone: true }).defaultNow(),
});
