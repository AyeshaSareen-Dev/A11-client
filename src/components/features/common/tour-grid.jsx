import getPackages from "@/api/package/get-packages";
import ErrorFallback from "@/components/ui/error-fallback";
import { useSuspenseQuery } from "@tanstack/react-query";
import React from "react";
import PackageCard from "../home/package-card";

function TourGrid({ limit = 6 }) {
  const { isFetching, error, data } = useSuspenseQuery({
    queryKey: ["packages", limit],
    queryFn: async () => await getPackages(1, limit),
  });

  if (error && !isFetching) {
    return <ErrorFallback />;
  }

  const packages = data.payload;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {packages.map((pkg) => (
        <PackageCard key={pkg.id} data={pkg} />
      ))}
    </div>
  );
}

export default TourGrid;
