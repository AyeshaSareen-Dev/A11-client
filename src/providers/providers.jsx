import React from "react";
import ScrollToTopProvider from "./scroll-to-top-provider";
import SiteTitleProvider from "./site-title-provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
const Providers = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ScrollToTopProvider>
        <SiteTitleProvider>{children}</SiteTitleProvider>
      </ScrollToTopProvider>
    </QueryClientProvider>
  );
};

export default Providers;
