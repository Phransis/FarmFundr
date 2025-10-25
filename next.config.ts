import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ensure Next traces files from the correct project root when multiple
  // lockfiles exist on the machine (silences the warning about inferred root)
  outputFileTracingRoot: path.resolve(__dirname),
};

export default nextConfig;
