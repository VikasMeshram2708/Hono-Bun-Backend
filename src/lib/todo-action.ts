import { db } from "@/db";
import { todosSchema, user } from "../db/schema";
import { and, desc, eq } from "drizzle-orm";
import { NewTodo } from "./types";

// add new todo
export async function addTodo({ title, description, userId }: NewTodo) {
  if (!title || !userId) {
    throw new Error("Title and user ID are required");
  }
  const [newTodo] = await db
    .insert(todosSchema)
    .values({
      title,
      description,
      userId,
    })
    .returning();
  return newTodo;
}

// get todos by userId
export async function getTodosByUserId(userId: string) {
  const LIMIT = 10;
  const todos = await db
    .select()
    .from(todosSchema)
    .where(eq(todosSchema.userId, userId))
    .orderBy(desc(todosSchema.createdAt))
    .limit(LIMIT);
  return todos;
}

// get single todo
export async function getTodoById({
  todoId,
  userId,
}: {
  todoId: string;
  userId: string;
}) {
  const [todo] = await db
    .select()
    .from(todosSchema)
    .where(and(eq(todosSchema.id, todoId), eq(todosSchema.userId, userId)))
    .limit(1);
  return todo;
}
