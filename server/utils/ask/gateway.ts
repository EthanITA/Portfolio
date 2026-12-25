import type { ClientOptions } from "@anthropic-ai/sdk";

interface Call {
  endpoint: string;
  headers: Record<string, string>;
  provider: "anthropic";
  query: unknown;
}

interface Options {
  gateway: { metadata: Record<string, boolean | string> };
  signal?: AbortSignal;
}

/** The part of Cloudflare's AI binding that a call to Claude goes through. */
export interface Ai {
  gateway: (id: string) => { run: (call: Call, options: Options) => Promise<Response> };
}

/** The SDK's way out, through the gateway that keeps every question with its answer, its cost and how long it took. */
export const through =
  (ai: Ai, metadata: Options["gateway"]["metadata"]): NonNullable<ClientOptions["fetch"]> =>
  async (input, init) => {
    const request = new Request(input, init);
    const call: Call = {
      endpoint: new URL(request.url).pathname.slice(1),
      headers: Object.fromEntries(request.headers),
      provider: "anthropic",
      query: await request.json(),
    };
    return ai.gateway("madong").run(call, { gateway: { metadata }, signal: init?.signal ?? undefined });
  };
