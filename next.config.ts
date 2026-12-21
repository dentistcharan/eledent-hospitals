import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  trailingSlash: false,
  // Landing-page ad URLs are commonly shared with a trailing slash. Serve
  // both forms directly so Lighthouse and real visitors avoid a redirect.
  skipTrailingSlashRedirect: true,
  turbopack: {
    root: path.join(__dirname),
  },

  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "backend.eledenthospitals.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "www.backend.eledenthospitals.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "eledenthospitals.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "www.eledenthospitals.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "cms.eledenthospitals.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "reinventmedia.in",
        pathname: "/insightOpinion/wp-content/uploads/**",
      },
    ],
  },

  async headers() {
    return [
      {
        source:
          "/:path*.:ext(jpg|jpeg|png|webp|avif|svg|woff|woff2|ttf)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*.:ext(css|js)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=31536000",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "header", key: "x-forwarded-proto", value: "http" }],
        destination: "https://eledenthospitals.com/:path*",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.eledenthospitals.com" }],
        destination: "https://eledenthospitals.com/:path*",
        statusCode: 301,
      },
      // SEO audit: preserve authority for legacy URLs instead of serving 404s.
      {
        source: "/services/pediatric-dentistry",
        destination: "/services/pediatric-dentistry-in-hyderabad",
        permanent: true,
      },
      {
        source: "/locations/banjara-hills",
        destination: "/banjara-hills",
        permanent: true,
      },
      {
        source: "/locations/kukatpally",
        destination: "/kukatpally",
        permanent: true,
      },
      {
        source: "/services/dental-implants-in-hyderabad",
        destination: "/services/advanced-and-painless-dental-implants",
        permanent: true,
      },
      {
        source: "/dental-veneers-cost-in-hyderabad",
        destination: "/blogs/dental-veneers-cost-in-hyderabad",
        permanent: true,
      },
      {
        source: "/services/flexi-denture-clinic-in-hyderabad",
        destination: "/services/flexi-denture-treatment-in-hyderabad",
        permanent: true,
      },
      {
        source: "/services/gum-care-treatment",
        destination: "/services/laser-gum-treatment-hyderabad",
        permanent: true,
      },
      {
        source: "/services/smile-makeover-in-kondapur",
        destination: "/services/smile-makeover-hyderabad",
        permanent: true,
      },
      {
        source: "/services/smile-design-in-kondapur",
        destination: "/services/smile-designing-in-kondapur",
        permanent: true,
      },
      {
        source: "/services/smile-design-in-banjara-hills",
        destination: "/services/smile-designing-in-banjara-hills",
        permanent: true,
      },
      {
        source: "/location/:slug",
        destination: "/:slug",
        permanent: true,
      },
      {
        source: "/dental-implant-cost-in-hyderabad",
        destination: "/blogs/dental-implant-cost-in-hyderabad",
        permanent: true,
      },
      {
        source: "/root-canal-treatment-cost-in-hyderabad",
        destination: "/blogs/root-canal-treatment-cost-in-hyderabad",
        permanent: true,
      },
      {
        source: "/look-for-a-pediatric-dentist-for-your-infants-teeth",
        destination: "/blogs/look-for-a-pediatric-dentist-for-your-infants-teeth",
        permanent: true,
      },
      {
        source: "/how-smile-makeovers-transform-facial-harmony",
        destination: "/blogs/how-smile-makeovers-transform-facial-harmony",
        permanent: true,
      },
      {
        source:
          "/the-benefits-of-digital-dentistry-advanced-technology-for-precise-care",
        destination:
          "/blogs/the-benefits-of-digital-dentistry-advanced-technology-for-precise-care",
        permanent: true,
      },
      {
        source: "/step-by-step-guide-to-the-dental-implant-procedure",
        destination: "/blogs/step-by-step-guide-to-the-dental-implant-procedure",
        permanent: true,
      },
      {
        source: "/get-your-wisdom-tooth-removed-to-prevent-tooth-loss",
        destination: "/blogs/get-your-wisdom-tooth-removed-to-prevent-tooth-loss",
        permanent: true,
      },
      {
        source: "/a-step-by-step-guide-how-to-get-invisalign-treatment",
        destination: "/blogs/a-step-by-step-guide-how-to-get-invisalign-treatment",
        permanent: true,
      },
      {
        source:
          "/know-the-benefits-of-dental-implants-say-goodbye-to-missing-teeth",
        destination:
          "/blogs/know-the-benefits-of-dental-implants-say-goodbye-to-missing-teeth",
        permanent: true,
      },
      {
        source: "/how-to-fix-teeth-gap-expert-solutions",
        destination: "/blogs/how-to-fix-teeth-gap-expert-solutions",
        permanent: true,
      },
      {
        source: "/what-are-dental-veneers-and-how-do-they-work",
        destination: "/blogs/what-are-dental-veneers-and-how-do-they-work",
        permanent: true,
      },
      {
        source: "/types-of-dental-filling-which-one-is-right-for-your-teeth",
        destination:
          "/blogs/types-of-dental-filling-which-one-is-right-for-your-teeth",
        permanent: true,
      },
      {
        source: "/common-causes-of-tooth-pain-and-how-to-address-them",
        destination: "/blogs/common-causes-of-tooth-pain-and-how-to-address-them",
        permanent: true,
      },
      {
        source: "/how-safe-are-dental-implants-if-you-have-diabetes",
        destination: "/blogs/how-safe-are-dental-implants-if-you-have-diabetes",
        permanent: true,
      },
      {
        source: "/benefits-of-invisalign-straighter-and-healthier-teeth",
        destination: "/blogs/benefits-of-invisalign-straighter-and-healthier-teeth",
        permanent: true,
      },
      {
        source: "/teeth-whitening-process-achieve-a-brighter-smile-easily",
        destination:
          "/blogs/teeth-whitening-process-achieve-a-brighter-smile-easily",
        permanent: true,
      },
      {
        source: "/dental-crowns-types-benefits-and-procedure",
        destination: "/blogs/dental-crowns-types-benefits-and-procedure",
        permanent: true,
      },
      {
        source: "/best-reasons-to-have-your-teeth-professionally-whitened",
        destination:
          "/blogs/best-reasons-to-have-your-teeth-professionally-whitened",
        permanent: true,
      },
      {
        source: "/advantages-of-laser-assisted-root-canal-treatment",
        destination: "/blogs/advantages-of-laser-assisted-root-canal-treatment",
        permanent: true,
      },
      {
        source: "/why-dental-implants-are-the-best-solution-for-missing-teeth",
        destination:
          "/blogs/why-dental-implants-are-the-best-solution-for-missing-teeth",
        permanent: true,
      },
      {
        source: "/what-is-smile-design-types-treatment-its-cost",
        destination: "/blogs/what-is-smile-design-types-treatment-its-cost",
        permanent: true,
      },
      {
        source: "/types-of-dental-implants-and-which-one-is-best-for-you",
        destination:
          "/blogs/types-of-dental-implants-and-which-one-is-best-for-you",
        permanent: true,
      },
      {
        source: "/services/invisalign-treatment-hyderabad",
        destination: "/services/invisalign-treatment",
        permanent: true,
      },
      {
        source: "/conseous-sedation",
        destination: "/services/conscious-sedation",
        permanent: true,
      },
      {
        source: "/conscious-sedation-hyderabad",
        destination: "/services/conscious-sedation",
        permanent: true,
      },
      {
        source: "/services/wisdom-teeth-removal-hyderabad",
        destination: "/services/wisdom-teeth-removal",
        permanent: true,
      },
      {
        source: "/services/braces-treatments",
        destination: "/services/braces-aligners",
        permanent: true,
      },
      {
        source: "/services/dental-veneers-in-hyderabad",
        destination: "/services/dental-veneers",
        permanent: true,
      },
      {
        source: "/services/orthodontist-in-hyderabad",
        destination: "/services/orthodontic-treatment",
        permanent: true,
      },
      {
        source: "/services/tooth-pain-treatment-in-hyderabad",
        destination: "/services/tooth-pain-treatment",
        permanent: true,
      },
      {
        source: "/microscopic-dentistry",
        destination: "/services/microscopic-dentistry",
        permanent: true,
      },
      {
        source: "/services/dental-veneers-in-kondapur-2",
        destination: "/services/dental-veneers-in-kondapur",
        permanent: true,
      },
      {
        source: "/dentist-in-kondapur",
        destination: "/best-dentist-in-kondapur",
        permanent: true,
      },
      {
        source: "/blog/category/dental-care",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog/category/dental-crowns",
        destination: "/blogs/dental-crowns-types-benefits-and-procedure",
        permanent: true,
      },
      {
        source: "/blog/category/dental-filling",
        destination:
          "/blogs/types-of-dental-filling-which-one-is-right-for-your-teeth",
        permanent: true,
      },
      {
        source: "/blog/category/dental-implant",
        destination: "/blogs/dental-implant-cost-in-hyderabad",
        permanent: true,
      },
      {
        source: "/blog/category/invisalign",
        destination: "/blogs/a-step-by-step-guide-how-to-get-invisalign-treatment",
        permanent: true,
      },
      {
        source: "/blog/category/pediatric",
        destination: "/blogs/look-for-a-pediatric-dentist-for-your-infants-teeth",
        permanent: true,
      },
      {
        source: "/blog/category/root-canal-treatment",
        destination: "/blogs/root-canal-treatment-cost-in-hyderabad",
        permanent: true,
      },
      {
        source: "/blog/category/smile-design",
        destination: "/blogs/what-is-smile-design-types-treatment-its-cost",
        permanent: true,
      },
      {
        source: "/blog/category/smile-makeover",
        destination: "/blogs/how-smile-makeovers-transform-facial-harmony",
        permanent: true,
      },
      {
        source: "/blog/category/teeth-gap-treatment",
        destination: "/blogs/how-to-fix-teeth-gap-expert-solutions",
        permanent: true,
      },
      {
        source: "/blog/category/teeth-whitening",
        destination:
          "/blogs/teeth-whitening-process-achieve-a-brighter-smile-easily",
        permanent: true,
      },
      {
        source: "/blog/category/tooth-pain",
        destination: "/blogs/common-causes-of-tooth-pain-and-how-to-address-them",
        permanent: true,
      },
      {
        source: "/blog/category/wisdom-tooth",
        destination: "/blogs/get-your-wisdom-tooth-removed-to-prevent-tooth-loss",
        permanent: true,
      },
      {
        source: "/smile-makeover",
        destination: "/services/smile-makeover-hyderabad",
        permanent: true,
      },
      {
        source: "/services/smile-makeover",
        destination: "/services/smile-makeover-hyderabad",
        permanent: true,
      },
      {
        source: "/services/smile-makeover-in-hyderabad",
        destination: "/services/smile-makeover-hyderabad",
        permanent: true,
      },
      {
        source: "/services/advanced-dental-implants",
        destination: "/services/advanced-and-painless-dental-implants",
        permanent: true,
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/dental-implant",
        destination: "/dental-implant/index.html",
      },
      {
        source: "/store-visit-generic",
        destination: "/store-visit-generic/index.html",
      },
      {
        source: "/kondapur-generic",
        destination: "/kondapur-generic/index.html",
      },
      {
        source: "/dental-generic",
        destination: "/dental-generic/index.html",
      },
      {
        source: "/invisalign",
        destination: "/invisalign/index.html",
      },
      {
        source: "/braces",
        destination: "/braces/index.html",
      },
      {
        source: "/kukatpally-generic",
        destination: "/kukatpally-generic/index.html",
      },
      {
        source: "/aligners",
        destination: "/aligners/index.html",
      },
      {
        source: "/implant",
        destination: "/implant/index.html",
      },
      {
        source: "/generic",
        destination: "/generic/index.html",
      },
      {
        source: "/kondapur-kukatpally-generic",
        destination: "/kondapur-kukatpally-generic/index.html",
      },
      {
        source: "/dentures",
        destination: "/dentures/index.html",
      },
      {
        source: "/gum-disease-treatment",
        destination: "/gum-disease-treatment/index.html",
      },
      {
        source: "/dental-veneers",
        destination: "/dental-veneers/index.html",
      },
      {
        source: "/rct-with-crown",
        destination: "/rct-with-crown/index.html",
      },
      {
        source: "/root-canal-treatment",
        destination: "/root-canal-treatment/index.html",
      },
      {
        source: "/banjara-hills-manikonda-generic",
        destination: "/banjara-hills-manikonda-generic/index.html",
      },

      {
        source: "/kompally-generic",
        destination: "/kompally-generic/index.html",
      },
      {
        source: "/a-kompally-generic",
        destination: "/a-kompally-generic/index.html",
      },
      {
        source: "/a-generic",
        destination: "/a-generic/index.html",
      },
    ];
  },
};

export default nextConfig;
