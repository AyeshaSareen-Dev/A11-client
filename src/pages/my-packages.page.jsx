import PackageTable from "@/components/features/package/package-table";
import SiteLoading from "@/components/ui/site-loading";
import { Package2 } from "lucide-react";
import React, { Suspense } from "react";

function MyPackagesPage() {
  return (
    <section className="h-[calc(100vh-86px)] overflow-auto flex flex-col">
      <div className="card grow">
        <div className="card-body">
          <h4 className="card-title">
            <Package2 />
            My Packages
          </h4>
          <Suspense
            fallback={
              <SiteLoading className={"min-h-0 grow w-full"} />
            }
          >
            <PackageTable />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

export default MyPackagesPage;
