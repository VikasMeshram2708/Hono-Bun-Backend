import { Hono } from "hono";
import { auth } from "./lib/auth";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import { todos as TodosRoute } from "./routes/todos-route";

const app = new Hono();

app
  .use(
    "*", // or replace with "*" to enable cors for all routes
    cors({
      origin: "http://localhost:3000", // replace with your origin
      allowHeaders: ["Content-Type", "Authorization"],
      allowMethods: ["POST", "GET", "OPTIONS"],
      exposeHeaders: ["Content-Length"],
      maxAge: 600,
      credentials: true,
    })
  )
  .use(logger())
  .on(["POST", "GET"], "/api/auth/*", (c) => auth.handler(c.req.raw))
  .route("/api/todos", TodosRoute)
  .get("/", (c) => {
    return c.text("Hello Hono!");
  });

export default app;
