// The site is exported as plain static files (the "out" folder), so it can be hosted on
// GitHub Pages, Vercel, Netlify or any web host.
// On GitHub Pages the site lives under /<repository-name>, so the deploy workflow sets
// NEXT_PUBLIC_BASE_PATH to that path. Locally and on Vercel it stays empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
