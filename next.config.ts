import type { NextConfig } from "next";
import path from "path";

// The test site on GitHub Pages is plain files under /martiweb. It's built by
// .github/workflows/pages.yml; every other build is a normal Next.js build.
const forGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = forGitHubPages ? "/martiweb" : "";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(forGitHubPages && {
    output: "export",
    basePath,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
