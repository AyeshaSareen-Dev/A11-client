import React, { StrictMode, useEffect } from "react";
import { themeChange } from "theme-change";
import AuthProvider from "./providers/auth-provider";
import { RouterProvider } from "react-router";
import AppRoutes from "./routes/routes";
import { ToastContainer } from "react-toastify";
import ScrollToTopProvider from "./providers/scroll-to-top-provider";

function App() {
  useEffect(() => {
    themeChange(false);
  }, []);

  return (
    <StrictMode>
      <AuthProvider>
        <RouterProvider router={AppRoutes} />
      </AuthProvider>
      <ToastContainer />
    </StrictMode>
  );
}

export default App;
