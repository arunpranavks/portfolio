// next.config.js
import withMDX from '@next/mdx' // This is a function that returns a config enhancer

const withMDXConfig = withMDX({
  extension: /\.mdx?$/,
  options: {}, // mdx options here, if needed
})

// Old addresses keep working and pass their Google ranking to the new ones
const moved = [
  ["/images/arunpranav-ks.jpg", "/images/arunpranav-ks.jpeg"],
  ["/images/arunpranav-ks-devsecops-engineer.jpg", "/images/arunpranav-ks-devsecops-engineer.jpeg"],
  ["/blog/mailchimp", "/blog/from-college-to-cloud-devops-journey"],
  ["/work/automate-design-handovers-with-a-figma-to-code-pipeline", "/work/secure-cicd-pipeline-devsecops"],
  ["/work/building-once-ui-a-customizable-design-system", "/work/api-monitoring-prometheus-grafana"],
  ["/blog/pages", "/blog/from-college-to-cloud-devops-journey"],
  ["/blog/quick-start", "/blog/life-as-a-devsecops-engineer"],
  ["/images/arunsuit.jpg", "/images/arunpranav-ks.jpeg"],
  ["/images/arun.JPG", "/images/arunpranav-ks-devsecops-engineer.jpeg"],
  ["/images/gallery/1755711924796.jpg", "/images/gallery/arunpranav-ks-award-on-stage.jpg"],
  ["/images/gallery/full.JPG", "/images/gallery/arunpranav-ks-portrait.jpg"],
  ["/images/gallery/1755711886703.jpg", "/images/gallery/traditional-drummers-arunpranav-ks.jpg"],
  ["/images/gallery/1755711922135.jpg", "/images/gallery/awards-event-group-photo-arunpranav-ks.jpg"],
  ["/images/gallery/IMG_1723.JPG", "/images/gallery/arunpranav-ks-outdoors.jpg"],
  ["/images/gallery/1755711905843.jpg", "/images/gallery/led-dance-performance-arunpranav-ks.jpg"],
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  //output: "export", // For static HTML export
  basePath: "", // Change to "/portfolio" if deploying under sub-path
  assetPrefix: "/", // Match basePath if using it
  async redirects() {
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  // Files the share image reads while running. Vercel only ships what is listed or imported
  outputFileTracingIncludes: {
    "/og": ["./src/app/og/fonts/*", "./public/images/arunpranav-ks.jpeg"],
    "/mail-header": ["./src/app/og/fonts/*"],
    "/blog": ["./src/app/blog/posts/*", "./src/app/work/projects/*"],
    "/sitemap.xml": ["./src/app/blog/posts/*", "./src/app/work/projects/*"],
    "/api/arena/medium": ["./src/app/blog/posts/*", "./src/app/work/projects/*"],
  },
  images: {
    unoptimized: true,
  },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
};


export default withMDXConfig(nextConfig)
