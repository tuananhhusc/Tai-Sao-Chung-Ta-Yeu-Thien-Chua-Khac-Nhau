import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: isProd ? "/Tai-Sao-Chung-Ta-Yeu-Thien-Chua-Khac-Nhau" : "",
  assetPrefix: isProd ? "/Tai-Sao-Chung-Ta-Yeu-Thien-Chua-Khac-Nhau/" : "",
};

export default nextConfig;
