import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { findSupportedChatModel } from "@deltacode/shared";

const createSessionSchema = z.object({
  title: z.string(),
  cwd: z.string().optional(),

  initialMessage: z
    .object({
      role: z.string(),
      content: z.string(),
      mode: z.string(),
      model: z
        .string()
        .refine(
          (id) => !!findSupportedChatModel(id),
          "Unsupported model"
        ),
    })
    .optional(),
});

const createSessionValidator = zValidator(
  "json",
  createSessionSchema,
  (result, c) => {
    if (!result.success) {
      return c.json(
        {
          error: "Invalid request body",
          details: result.error,
        },
        400
      );
    }
  }
);


// Mock database
const sessions: any[] = [
  {
    id: "1",
    title: "First Mock Session",
    cwd: "/home/user/project",
    userId: "mock-user",
    messages: [],
    createdAt: new Date(),
  },
];


const app = new Hono()


// Get all sessions
.get("/", async (c) => {
  return c.json(sessions);
})


// Get session by id
.get("/:id", async (c) => {
  const id = c.req.param("id");

  const session = sessions.find(
    (session) => session.id === id
  );

  if (!session) {
    return c.json(
      {
        error: "Session not found",
      },
      404
    );
  }

  return c.json(session);
})


// Create session
.post("/", createSessionValidator, async (c) => {

  const { initialMessage, ...data } =
    c.req.valid("json");


  const newSession = {
    id: crypto.randomUUID(),

    ...data,

    userId: "mock-user",

    messages: initialMessage
      ? [
          {
            id: crypto.randomUUID(),
            ...initialMessage,
            status: "COMPLETE",
            createdAt: new Date(),
          },
        ]
      : [],

    createdAt: new Date(),
  };


  // save in mock db
  sessions.push(newSession);


  return c.json(
    newSession,
    201
  );
})

export default app;