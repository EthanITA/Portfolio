import Anthropic from "@anthropic-ai/sdk";
import type { Stream } from "@anthropic-ai/sdk/streaming";
import { defineHandler } from "nitro";
import { readValidatedBody } from "nitro/h3";

import { Asked } from "../../app/utils/ask/asked";
import { topics } from "../../app/utils/ask/topics";
import { brief } from "../utils/ask/brief";
import { through } from "../utils/ask/gateway";
import { envOf } from "../utils/cloudflare";

const wordsOf = (events: Stream<Anthropic.RawMessageStreamEvent>): ReadableStream<string> =>
  new ReadableStream({
    cancel: () => events.controller.abort(),
    start: async (words) => {
      for await (const event of events) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") words.enqueue(event.delta.text);
        if (event.type === "message_delta" && event.delta.stop_reason !== "end_turn") {
          throw new Error(`The answer stopped early: ${event.delta.stop_reason}`);
        }
      }
      words.close();
    },
  });

// A missing key or a reached spending limit throws here, so the page gets an error and offers an email instead.
// The gateway takes the key for ours only in x-api-key, and the SDK alone would send it as a bearer token.
export default defineHandler(async (event): Promise<Response> => {
  const { isTyped, question, said, talk, topic = "anything" } = await readValidatedBody(event, Asked);
  const { AI, ANTHROPIC_API_KEY } = envOf(event);
  const { subject } = topics[topic];
  const client = new Anthropic({
    apiKey: null,
    defaultHeaders: { "x-api-key": ANTHROPIC_API_KEY },
    fetch: through(AI, { isTyped, site: event.url.host, talk, topic }),
    maxRetries: 1,
    timeout: 20_000,
  });
  const events = await client.messages.create({
    max_tokens: 4000,
    messages: [
      ...said.flatMap((turn): Anthropic.MessageParam[] => [
        { content: turn.question, role: "user" },
        { content: turn.answer, role: "assistant" },
      ]),
      { content: question, role: "user" },
    ],
    model: "claude-haiku-5-5",
    output_config: { effort: "medium" },
    stream: true,
    system: subject ? `${brief}\n\nThe question was asked next to ${subject}, so "it" or "this" can mean that.` : brief,
  });

  return new Response(wordsOf(events).pipeThrough(new TextEncoderStream()), {
    headers: { "cache-control": "no-store", "content-type": "text/plain; charset=utf-8" },
  });
});
