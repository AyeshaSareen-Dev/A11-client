import React, { StrictMode, useEffect } from "react";
import { themeChange } from "theme-change";
import AuthProvider from "./providers/auth-provider";
import { RouterProvider } from "react-router";
import AppRoutes from "./routes/routes";
import { ToastContainer } from "react-toastify";
import ScrollToTopProvider from "./providers/scroll-to-top-provider";
import AuthTokenProvider from "./providers/auth-token-provicer";

function App() {
  useEffect(() => {
    themeChange(false);
  }, []);

  return (
    <StrictMode>
      <AuthProvider>
        <AuthTokenProvider>
          <RouterProvider router={AppRoutes} />
        </AuthTokenProvider>
      </AuthProvider>
      <ToastContainer />
    </StrictMode>
  );
}

export default App;
