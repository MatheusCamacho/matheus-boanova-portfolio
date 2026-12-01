import "../globals.css";
import { PortfolioLayout, portfolioMetadata } from "@/components/PortfolioLayout";

export const metadata = portfolioMetadata("pt");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <PortfolioLayout locale="pt">{children}</PortfolioLayout>;
}
