import { defineHandler } from "nitro";
import { getRouterParam } from "nitro/h3";
import { parse } from "range-parser";

import { envOf } from "../../utils/cloudflare";

// Cloudflare Pages answers a byte range with the whole file, and Safari plays no video without the range it asked for.
export default defineHandler(async (event): Promise<Response> => {
  const path = `/films/${getRouterParam(event, "name")}`;
  const file = await envOf(event).ASSETS.fetch(new Request(new URL(path, event.url), event.req));
  const asked = event.req.headers.get("range");
  if (!asked || file.status !== 200) return file;

  const bytes = await file.arrayBuffer();
  const size = bytes.byteLength;
  const { ranges, type } = parse(size, asked);
  const [range] = ranges;
  if (type !== "bytes" || !range || ranges.length > 1) return new Response(bytes, file);

  const headers = new Headers(file.headers);
  headers.set("accept-ranges", "bytes");
  headers.set("content-range", `bytes ${range.start}-${range.end}/${size}`);
  return new Response(bytes.slice(range.start, range.end + 1), { headers, status: 206 });
});
