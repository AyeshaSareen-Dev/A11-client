import React from "react";

const PageContainer = ({ children }) => {
  return (
    <main className="min-h-[calc(100vh-285px)] bg-red-500">{children}</main>
  );
};

export default PageContainer;
