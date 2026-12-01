import { portfolioSocialImage } from "@/components/PortfolioSocialImage";

export const dynamic = "force-static";

export function GET() {
  return portfolioSocialImage("pt");
}
