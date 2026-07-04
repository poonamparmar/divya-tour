import { Suspense, lazy, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import ScrollToTop from "@/components/ScrollToTop";

import { initGA, trackPageView } from "./analytics";

// Pages
import Index from "./pages/Index";
const Places = lazy(() => import("./pages/Places"));
const PlaceDetail = lazy(() => import("./pages/PlaceDetail"));
const Poojas = lazy(() => import("./pages/Poojas"));
const PoojaDetail = lazy(() => import("./pages/PoojaDetail"));
const Vehicles = lazy(() => import("./pages/Vehicles"));
const Hotels = lazy(() => import("./pages/Hotels"));
const Nearby = lazy(() => import("./pages/Nearby"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location]);

  return null;
}

export default function App() {
  useEffect(() => {
    initGA();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <AnalyticsTracker />
          <ScrollToTop />

          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center text-maroon text-xl font-semibold">
                Loading...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/places" element={<Places />} />
              <Route path="/places/:slug" element={<PlaceDetail />} />
              <Route path="/poojas" element={<Poojas />} />
              <Route path="/poojas/:slug" element={<PoojaDetail />} />
              <Route path="/vehicles" element={<Vehicles />} />
              <Route path="/hotels" element={<Hotels />} />
              <Route path="/nearby" element={<Nearby />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}