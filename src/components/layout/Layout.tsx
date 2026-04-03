import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MarketTicker from "@/components/shared/MarketTicker";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="pt-16 md:pt-20">
        <MarketTicker />
        <main className="flex-1">{children}</main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
