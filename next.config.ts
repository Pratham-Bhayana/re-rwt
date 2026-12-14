import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

/** Absolute app root — parent ~/package-lock.json otherwise makes Turbopack treat
 *  /Users/pratham as [project], which breaks the React Client Manifest
 *  (global-error.js not found). */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  serverExternalPackages: ["mongoose", "bcryptjs", "jsonwebtoken", "nodemailer", "web-push", "@react-pdf/renderer"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    qualities: [70, 75],
  },
};

export default nextConfig;
