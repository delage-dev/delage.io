import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  output: "standalone",
};

const withMDX = createMDX({
  options: {
    // String form (not imported function) so the config stays serializable for Turbopack.
    remarkPlugins: [["remark-frontmatter"]],
  },
});

export default withMDX(nextConfig);
