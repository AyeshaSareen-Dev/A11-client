import React from "react";
import { Outlet, useNavigation } from "react-router";
import Navbar from "../ui/navbar";
import Footer from "../ui/footer";
import PageContainer from "../ui/page-container";
import SiteTitleProvider from "@/providers/site-title-provider";
import SiteLoading from "../ui/site-loading";
import ScrollToTopProvider from "@/providers/scroll-to-top-provider";
import Providers from "@/providers/providers";

export default function RootLayout() {
  const navigation = useNavigation();

  return (
    <Providers>
      {/* Navbar */}
      <Navbar />
      <PageContainer>
        {navigation.state === "loading" ? <SiteLoading /> : <Outlet />}
      </PageContainer>
      {/* footer */}
      <Footer />
    </Providers>
  );
}
