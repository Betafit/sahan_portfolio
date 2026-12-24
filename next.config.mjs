// Static export so the site can be hosted on GitHub Pages (or any static host).
// NEXT_PUBLIC_BASE_PATH is set by the GitHub Actions workflow:
//   - "" when the site uses a custom domain (e.g. sahanpt.co.uk)
//   - "/repo-name" when it lives at https://org-name.github.io/repo-name
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
