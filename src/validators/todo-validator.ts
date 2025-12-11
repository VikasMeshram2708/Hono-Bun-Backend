import * as z from "zod";
import { zValidator } from "@hono/zod-validator";

export const createTodoSchema = z
  .object({
    title: z.string().min(1, "Title is required").max(500, "Title is too long"),
    description: z.string().max(1000, "Description is too long").optional(),
    completed: z.boolean().default(false),
  })
  .strict();

export const createTodoValidator = zValidator(
  "json",
  createTodoSchema,
  (result, c) => {
    if (!result.success) {
      return c.json(
        { error: result.error.issues.map((issue) => issue.message) },
        400
      );
    }
  }
);
