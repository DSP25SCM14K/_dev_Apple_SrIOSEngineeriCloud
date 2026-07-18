import type {NextConfig} from "next";
const repo="_dev_Apple_SrIOSEngineeriCloud";
const nextConfig:NextConfig={output:"export",basePath:`/${repo}`,assetPrefix:`/${repo}`,trailingSlash:true,images:{unoptimized:true},turbopack:{root:process.cwd()}};
export default nextConfig;
