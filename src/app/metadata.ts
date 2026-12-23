import { createMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";

export default createMetadata({
  title: "Home",
  description: "Antonio Nelson, software engineer in Accra, Ghana. Production web, mobile and AI systems, with a background in machine learning and embedded hardware.",
  path: routes.home,
  // The home page should use the default OG image
}); 