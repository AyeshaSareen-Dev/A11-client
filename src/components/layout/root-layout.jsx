import React from "react";
import { Outlet, useNavigation } from "react-router";
import Navbar from "../ui/navbar";
import Footer from "../ui/footer";
import PageContainer from "../ui/page-container";
import SiteTitleProvider from "@/providers/site-title-provider";
import SiteLoading from "../ui/site-loading";
import ScrollToTopProvider from "@/providers/scroll-to-top-provider";

export default function RootLayout() {
  const navigation = useNavigation();

  return (
    <ScrollToTopProvider>
      <SiteTitleProvider>
        {/* Navbar */}
        <Navbar />
        <PageContainer>
          {navigation.state === "loading" ? <SiteLoading /> : <Outlet />}
        </PageContainer>
        {/* footer */}
        <Footer />
      </SiteTitleProvider>
    </ScrollToTopProvider>
  );
}
