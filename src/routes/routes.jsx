import { createBrowserRouter } from "react-router";
import RootLayout from "../components/layout/root-layout";
import SiteLoading from "@/components/ui/site-loading";
import ErrorLayout from "../components/layout/error-layout";
import React from "react";
import AboutUsPage from "@/pages/about-us.page";
import LoginPage from "@/pages/login-page.page";
import RegisterPage from "@/pages/register.page";
import HomePage from "@/pages/home.page";
import AllPackagesPage from "@/pages/all-packages.page";
import MyBookingsPage from "@/pages/my-bookings.page";
import PackageDetailsPage from "@/pages/package-details.page";
import MyPackagesPage from "@/pages/my-packages.page";
import AddPackagePage from "@/pages/add-package.page";
import EditPackagePage from "@/pages/edit-package.page";
import getPackage from "@/api/package/get-package";

const AppRoutes = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    HydrateFallback: SiteLoading,
    errorElement: <ErrorLayout />,
    children: [
      {
        path: "/",
        Component: HomePage,
        linkTitle: "Home",
      },
      {
        path: "/package",
        Component: AllPackagesPage,
        linkTitle: "All Packages",
        title: "All Packages",
      },
      {
        path: "/add-package",
        Component: AddPackagePage,
        title: "Add Packages",
        isPrivate: true,
      },
      {
        path: "/my-package",
        Component: MyPackagesPage,
        title: "Packages",
        isPrivate: true,
      },
      {
        path: "/package/:id",
        Component: PackageDetailsPage,
        title: "Packages",
        loader: async ({ params }) => await getPackage(params.id),
        isPrivate: true,
      },
      {
        path: "/edit-package/:id",
        Component: EditPackagePage,
        loader: async ({ params }) => await getPackage(params.id),
        title: "Edit Package",
        isPrivate: true,
      },
      {
        path: "/booking",
        Component: MyBookingsPage,
        linkTitle: "My Bookings",
        isPrivate: true,
        title: "Bookings",
      },
      {
        path: "/about",
        Component: AboutUsPage,
        linkTitle: "About Us",
        title: "About Us",
      },
      {
        path: "/login",
        Component: LoginPage,
        title: "Login",
      },
      {
        path: "/register",
        title: "Register",
        Component: RegisterPage,
      },
    ],
  },
]);

export default AppRoutes;
