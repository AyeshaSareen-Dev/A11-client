import React, { Suspense } from "react";
import { Link } from "react-router";
import { FaChevronDown } from "react-icons/fa";
import TourGrid from "../common/tour-grid";
import TourGridSkeleton from "../common/tour-grid-skeleton";
import { Button } from "@/components/ui/button";

const Featured = () => {
  return (
    <section className="py-14 px-4 max-w-6xl mx-auto text-center">
      <h2 className="text-4xl font-bold text-sky-500 mb-4">
        Featured Packages
      </h2>
      <p className="text-lg  mb-10">
        Explore our curated selection of top-rated packages for your next
        adventure.
      </p>

      <Suspense fallback={<TourGridSkeleton />}>
        <TourGrid />
      </Suspense>
      <Link to="/package">
        <Button
          size="sm"
          className="bg-sky-500 hover:bg-sky-400 text-white mt-4 text-sm"
        >
          <FaChevronDown className="size-4" /> Show All
        </Button>
      </Link>
    </section>
  );
};

export default Featured;
