import { createBrowserRouter } from "react-router";
import RootLayout from "../components/layout/root-layout";
import SiteLoading from "../components/layout/site-loading";
import ErrorLayout from "../components/layout/error-layout";
import React from "react";
import AboutUsPage from "@/pages/about-us.page";
import LoginPage from "@/pages/login-page.page";
import RegisterPage from "@/pages/register.page";
import HomePage from "@/pages/home.page";

const AppRoutes = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    HydrateFallback: SiteLoading,
    errorElement: <ErrorLayout />,
    children: [
      {
        path: '/',
        Component: HomePage,
      },
      {
        path: "/about",
        Component: AboutUsPage,
        linkTitle: "About Us",
      },
      {
        path: "/login",
        Component: LoginPage,
      },
      {
        path: "/register",
        Component: RegisterPage,
      },
    ],
  },
]);

export default AppRoutes;
