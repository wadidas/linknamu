/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // 프로필 사진을 외부(placehold.co)에서 불러오기 위해 허용합니다.
    remotePatterns: [{ protocol: "https", hostname: "placehold.co" }],
  },
};

export default nextConfig;
