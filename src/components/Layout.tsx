import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

export const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-dvh flex flex-col bg-cream relative">
    {/* Decorative side borders for ornate feel - desktop only */}
    <div className="hidden lg:block fixed inset-y-0 left-0 w-3 bg-maroon z-30 pointer-events-none" />
    <div className="hidden lg:block fixed inset-y-0 right-0 w-3 bg-maroon z-30 pointer-events-none" />

    <Navbar />
    <main className="flex-1 lg:px-3">{children}</main>
    <div className="lg:px-3"><Footer /></div>
    <WhatsAppButton />
  </div>
);
