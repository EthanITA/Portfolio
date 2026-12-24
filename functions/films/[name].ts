import { parse } from "range-parser";

interface Context {
  env: { ASSETS: { fetch: typeof fetch } };
  request: Request;
}

// Cloudflare Pages answers a byte range with the whole file, and Safari plays no video without the range it asked for.
export const onRequestGet = async ({ env, request }: Context): Promise<Response> => {
  const file = await env.ASSETS.fetch(request);
  const asked = request.headers.get("range");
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
};
