import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  sassOptions: {
    // 변수·믹스인만 모든 SCSS에 주입 (reset은 layout의 app.scss에서만 로드)
    additionalData: `@use "@/styles/variables" as *;
    @use "@/styles/mixins" as *;
    @use "@/styles/responsive" as *;
    
    `,
  },
};

export default nextConfig;
