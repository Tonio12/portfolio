import { createMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";

export default createMetadata({
  title: "Portfolio",
  description: "Case studies from Antonio Nelson's work on production web, mobile, AI and machine learning systems.",
  path: routes.portfolio,
  ogImage: "/images/portfolio-og.jpg" // Replace with an actual image path when available
}); 