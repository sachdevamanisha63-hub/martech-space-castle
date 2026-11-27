// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   // output: 'export',          // enables static export
//   reactStrictMode: true,
//   env: {
//     NEXT_PUBLIC_GTM_ID: process.env.NEXT_PUBLIC_GTM_ID,
//     // NEXT_PUBLIC_GOOGLE_ADS_ID: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
//   },
//   devIndicators: false,
//   images: {
//     unoptimized: true,       // needed for static export
//   },

//   async rewrites() {
//     return [
//       {
//         source: '/blog/',
//         destination: '/blog/',
//       },
//     ];
//   },
// }

// module.exports = nextConfig


/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', 
   trailingSlash: true,

  reactStrictMode: true,

  env: {
    NEXT_PUBLIC_GTM_ID: process.env.NEXT_PUBLIC_GTM_ID,
    // NEXT_PUBLIC_GOOGLE_ADS_ID: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
  },

  devIndicators: false,

  images: {
    unoptimized: true, 
  },

  // async rewrites() {
  //   return [
  //     {
  //       source: '/blog/',
  //       destination: '/blog/',
  //     },
  //   ];
  // },
};

module.exports = nextConfig;