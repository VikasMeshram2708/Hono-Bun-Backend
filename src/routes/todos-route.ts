import { getTodoById, addTodo, getTodosByUserId } from "@/lib/todo-action";
import { authMiddleware } from "@/middlewares";
import { Hono } from "hono";
import { HonoEnv } from "@/lib/types";
import { createTodoValidator } from "@/validators/todo-validator";

export const todos = new Hono<HonoEnv>();

todos.use(authMiddleware());

// get all todos
todos.get("/", async (c) => {
  const user = c.get("user");

  try {
    const todos = await getTodosByUserId(user.id);
    return c.json(
      {
        success: true,
        data: {
          todos,
        },
        message: "todos fetched successfully",
      },
      201
    );
  } catch (error) {
    console.error(error);
    return c.json(
      {
        success: false,
        error: "Internal server error",
      },
      500
    );
  }
});

// create a new todo
todos.post("/", createTodoValidator, async (c) => {
  const user = await c.get("user");

  try {
    const todoData = await c.req.valid("json");

    await addTodo({
      ...todoData,
      userId: user?.id,
    });

    return c.json(
      {
        success: true,
        message: "New todo created",
      },
      201
    );
  } catch (error) {
    console.error(error);
    return c.json(
      {
        success: false,
        error: "Internal server error",
      },
      500
    );
  }
});

// gt a todo by id
todos.get("/:id", async (c) => {
  const user = c.get("user");

  try {
    const todoId = c.req.param("id").toString();
    const todo = await getTodoById({
      todoId,
      userId: user?.id,
    });

    if (!todo) {
      return c.json(
        {
          success: false,
          message: `Todo with id ${todoId} not found`,
        },
        404
      );
    }

    return c.json(
      {
        success: true,
        message: "todo fetched successfully",
        data: {
          todo,
        },
      },
      201
    );
  } catch (error) {
    console.error(error);
    return c.json(
      {
        success: false,
        error: "Internal server error",
      },
      500
    );
  }
});
