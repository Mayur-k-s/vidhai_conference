import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // @ts-ignore - turbopack is a valid option but might be missing from types
  turbopack: {
    root: path.resolve(__dirname),
  },
};
export default nextConfig;
