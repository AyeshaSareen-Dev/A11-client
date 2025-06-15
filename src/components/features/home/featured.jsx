import React from "react";
import PackageCard from "./package-card";
import { Link } from "react-router";
import { FaChevronDown } from "react-icons/fa";
import { useSuspenseQuery } from "@tanstack/react-query";
import getPackages from "@/api/package/get-packages";
import ErrorFallback from "@/components/ui/error-fallback";

const Featured = () => {
  const { isFetching, error, data: packages } = useSuspenseQuery({
    queryKey: ["packages"],
    queryFn: async () => await getPackages(1, 6)
  });

  if(error && !isFetching) {
    return (
      <ErrorFallback/>
    )
  }

  return (
    <section className="py-14 px-4 max-w-6xl mx-auto text-center">
      <h2 className="text-4xl font-bold text-sky-500 mb-4">
        Featured Packages
      </h2>
      <p className="text-lg  mb-10">
        Explore our curated selection of top-rated packages for your next
        adventure.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {packages.map((pkg) => (
          <PackageCard key={pkg.id} data={pkg} />
        ))}
      </div>
      <Link to="/package">
        <button className="btn btn-primary mt-4"><FaChevronDown className="size-5"/> Show All</button>
      </Link>
    </section>
  );
};

export default Featured;
