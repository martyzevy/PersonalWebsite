import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes plain HTML/CSS/JS to `out/`, with no
  // Node server behind it. That's what lets the result be dragged straight
  // into Netlify Drop (or any static host) instead of needing Vercel's
  // Next.js runtime.
  output: "export",
  // The default next/image loader calls a server-side optimization endpoint,
  // which doesn't exist in a static export. `unoptimized` makes it emit a
  // plain <img> at the source resolution instead of failing at request time.
  images: { unoptimized: true },
};

export default nextConfig;
