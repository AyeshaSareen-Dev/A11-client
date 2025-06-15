import React, { useMemo } from "react";
import ScrollToTopProvider from "./scroll-to-top-provider";
import SiteTitleProvider from "./site-title-provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useLocation } from "react-router";
import AppRoutes from "@/routes/routes";
import AuthGuardProvider from "./auth-guard-provider";

const queryClient = new QueryClient();
const Providers = ({ children }) => {
  const location = useLocation();

  const isPrivate = useMemo(() => {
    const allRoutes = AppRoutes.routes[0]?.children;
    const currentRoute = allRoutes?.find(
      (route) => {
        if(route.path.includes(':')) return location.pathname.startsWith(route.path.split(':')[0])
        return route.path === location.pathname
      }
    );
    return !!currentRoute.isPrivate;
  }, [location]);

  return (
    <QueryClientProvider client={queryClient}>
      <ScrollToTopProvider>
        <SiteTitleProvider>
          {isPrivate ? (
            <AuthGuardProvider>{children}</AuthGuardProvider>
          ) : (
            <>{children}</>
          )}
        </SiteTitleProvider>
      </ScrollToTopProvider>
    </QueryClientProvider>
  );
};

export default Providers;
