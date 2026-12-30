import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Addresses of the previous version of the site, already shared in places.
  async redirects() {
    return [
      { source: "/experience/ancient-heritage-damage-detection", destination: "/work/heritage-3d-scans", permanent: true },
      { source: "/publication/knowledge-distillation-wound-classification", destination: "/work/wound-image-distillation", permanent: true },
      { source: "/projects/fahmai-rag", destination: "/work/thai-product-rag", permanent: true },
      { source: "/resume-v1.html", destination: "/Atilak_Modetad_Resume.pdf", permanent: false },
      { source: "/projects/:slug", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
