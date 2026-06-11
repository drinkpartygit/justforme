/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // 
  },
  sassOptions: {
    implementation: 'sass-embedded',
  },
};

export default nextConfig;
