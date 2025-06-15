import React from "react";
import PackageCardSkeleton from "../home/package-card-skeleton";

function TourGridSkeleton({ cards = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {Array.from({ length: cards }, (_, idx) => idx).map((pkg) => (
        <PackageCardSkeleton key={pkg} />
      ))}
    </div>
  );
}

export default TourGridSkeleton;
