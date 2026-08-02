import type { NextConfig } from "next";
import path from "path";

const replitDomain = process.env.REPLIT_DEV_DOMAIN;

const nextConfig: NextConfig = {
  allowedDevOrigins: replitDomain
    ? [replitDomain, `*.${replitDomain}`, "127.0.0.1"]
    : ["*"],
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
