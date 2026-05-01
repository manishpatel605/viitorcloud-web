/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d3nnlutfh0tw4t.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "viitorcloud.com",
      },
      {
        protocol: "https",
        hostname: "staging.viitorcloud.co",
      },
      {
        protocol: "https",
        hostname: "viitorcloudblog.s3.ap-south-1.amazonaws.com",
      },
    ],
    path: process.env.IMAGE_PATH, //To manage the assets through Reverse Proxy
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  logging: { fetches: { fullUrl: true } },
};

module.exports = {
  async redirects() {
    return [
      {
        source: "/outsource-laravel-services-to-india",
        // destination: "/hire/laravel-developer", // local
        destination: "/hire/laravel-developer", // live

        permanent: true,
      },
      {
        source: "/outsource/laravel-services-to-india",
        // destination: "/hire/laravel-developer",  // local
        destination: "/hire/laravel-developer", // live
        permanent: true,
      },
      {
        source: "/outsource-ar-vr-services-to-india",
        // destination: "/hire/ar-vr-developer",// local
        destination: "/hire/ar-vr-developer", // live
        permanent: true,
      },
      {
        source: "/outsource-nodejs-services-to-india",
        // destination: "/hire/node-js-developer",  // local
        destination: "/hire/node-js-developer", // live
        permanent: true,
      },
      {
        source: "/outsource-angularjs-services-to-india",
        // destination: "/hire/angularjs-developer", // local
        destination: "/hire/angularjs-developer", // live
        permanent: true,
      },
      {
        source: "/outsource-reactjs-services-to-india",
        // destination: "/hire/reactjs-developer", // local
        destination: "/hire/reactjs-developer", // live

        permanent: true,
      },
      {
        source: "/outsource-unity3d-services-to-india",
        // destination: "/hire/unity-3d-developer",  // local
        destination: "/hire/unity-3d-developer", // live
        permanent: true,
      },
      {
        source: "/outsourcing-software-development-company-in-india",
        destination: "/",
        permanent: true,
      },
      {
        source: "/capabilities/ai-driven-automation-services",
        destination: "/capabilities/ai-driven-automation",
        permanent: true,
      },
      {
        source: "/capabilities/saas-product-engineering-services",
        destination: "/capabilities/saas-product-engineering",
        permanent: true,
      },
    ];
  },
  ...nextConfig,
};
