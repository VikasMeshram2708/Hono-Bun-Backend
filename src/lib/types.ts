import { InferSelectModel, InferInsertModel } from "drizzle-orm";

import type { todosSchema } from "@/db/schema/todos-schema";
import { auth } from "./auth";

export type Todo = InferSelectModel<typeof todosSchema>;

export type NewTodo = InferInsertModel<typeof todosSchema>;

export type HonoEnv = {
  Variables: {
    user: typeof auth.$Infer.Session.user;
    session: typeof auth.$Infer.Session.session;
  };
};
