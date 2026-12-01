import "../globals.css";
import { PortfolioLayout, portfolioMetadata } from "@/components/PortfolioLayout";

export const metadata = portfolioMetadata("en");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <PortfolioLayout locale="en">{children}</PortfolioLayout>;
}
