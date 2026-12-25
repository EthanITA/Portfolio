import type { H3Event } from "nitro/h3";
import type { CloudflareEnv } from "srvx";

import type { Ai } from "./ask/gateway";

declare module "srvx" {
  interface CloudflareEnv {
    AI: Ai;
    ANTHROPIC_API_KEY: string;
    ASSETS: { fetch: typeof fetch };
  }
}

export const envOf = ({ req }: H3Event): CloudflareEnv => {
  const env = req.runtime?.cloudflare?.env;
  if (!env) throw new Error("This route needs Cloudflare, so run the build with wrangler pages dev.");
  return env;
};
