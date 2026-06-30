/** @type {import('next').NextConfig} */

// Static export (for GitHub Pages) is enabled only when EXPORT=true, so the
// normal dev/build/start flow is unaffected. basePath matches the repo name
// so assets resolve under https://<user>.github.io/<repo>/.
const isExport = process.env.EXPORT === "true";
const repo = process.env.PAGES_BASE || "finance-dashboard";

const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  ...(isExport
    ? {
        output: "export",
        images: { unoptimized: true },
        basePath: `/${repo}`,
        assetPrefix: `/${repo}/`,
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
