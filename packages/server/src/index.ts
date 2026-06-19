import { Hono } from 'hono'
import { HTTPException } from 'hono/http-exception'
import sessions from "./routes/sessions"

const app = new Hono()

const routes = app.route("/sessions",sessions)

app.onError((error, c) => {
  if (error instanceof HTTPException) {
    return c.json({ 
      error: error.message || "Request failed",
    }, error.status);
  };
  console.error("Unhandled server error", error);
  return c.json({ error: "Internal server error" }, 500);
});

app.get('/', (c) => c.text('Hello Bun!'))

export type AppType = typeof routes

export default { port: 3000, fetch: app.fetch, idleTimeout: 255 };