import ReactGA from "react-ga4";

// Initialize Google Analytics
export const initGA = () => {
  ReactGA.initialize("G-6X0831SNW9");
};

// Track page views (GA4 recommended way)
export const trackPageView = (path: string) => {
  ReactGA.event("page_view", {
    page_path: path,
  });
};

// Optional: Track custom events (clicks, buttons, etc.)
export const trackEvent = (
  eventName: string,
  params?: Record<string, any>
) => {
  if (!eventName) return;

  ReactGA.event(eventName, params);
};