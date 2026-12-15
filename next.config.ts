import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
// Vercel's comment toolbar is injected on preview deployments only.
const isPreview = process.env.VERCEL_ENV === "preview";
const vercelLive = isPreview ? " https://vercel.live" : "";

// The pages are prerendered static HTML, so per-request nonces aren't possible
// (they would force dynamic rendering). Next.js inlines its page data in small
// <script> tags whose contents change every build, hence 'unsafe-inline' for
// scripts. The site renders no visitor-supplied content, so there is no
// injection point for it to protect; everything else is locked down, and
// external script chunks carry Subresource Integrity hashes (experimental.sri).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${vercelLive}`,
  "style-src 'self' 'unsafe-inline'" + vercelLive,
  "img-src 'self' blob: data:" + (isPreview ? " https://vercel.live https://vercel.com" : ""),
  "font-src 'self'" + (isPreview ? " https://vercel.live https://assets.vercel.com" : ""),
  "connect-src 'self' https://api.web3forms.com https://formsubmit.co" +
    (isPreview ? " https://vercel.live wss://ws-us3.pusher.com" : ""),
  `frame-src ${isPreview ? "https://vercel.live" : "'none'"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // HTTPS only, for two years, including any subdomains.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // No one can frame the site (clickjacking); CSP frame-ancestors covers modern browsers.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site needs none of these browser features.
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=(), hid=(), " +
      "magnetometer=(), gyroscope=(), accelerometer=(), display-capture=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  experimental: { sri: { algorithm: "sha384" } },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
