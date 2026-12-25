import z from "zod";

import { topicNames } from "./topics";

export const Asked = z.object({
  isTyped: z.boolean(),
  question: z.string().trim().min(1).max(4000),
  said: z.array(z.object({ answer: z.string().min(1).max(4000), question: z.string().min(1).max(4000) })).max(10),
  talk: z.uuid(),
  topic: z.enum(topicNames).optional(),
});
export type Asked = z.infer<typeof Asked>;
