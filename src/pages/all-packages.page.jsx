import PackageTable from "@/components/features/package/package-table";
import SearchingAnim from "@/components/ui/searching-anim";
import SiteLoading from "@/components/ui/site-loading";
import { Package2 } from "lucide-react";
import React, { Suspense, useMemo } from "react";
import { useSearchParams } from "react-router";

function AllPackagesPage() {
  const [searchParams, _] = useSearchParams();

  const key = useMemo(
    () =>
      `packages-${searchParams.get("page")}-${searchParams.get(
        "limit"
      )}-${searchParams.get("search")}`,
    [searchParams]
  );

  return (
    <section className="h-[calc(100vh-86px)] overflow-auto flex flex-col">
      <div className="card grow">
        <div className="card-body">
          <h4 className="card-title">
            <Package2 />
            My Packages
          </h4>
          <Suspense
            key={key}
            fallback={<SearchingAnim className={"min-h-0 grow w-full"} />}
          >
            <PackageTable variant="default" />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

export default AllPackagesPage;
