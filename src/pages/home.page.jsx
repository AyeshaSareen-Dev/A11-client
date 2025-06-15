import Carousel from "@/components/features/home/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import React, { Suspense } from "react";

function HomePage() {
  return (
    <section className="space-y-4">
      <Suspense
        fallback={
          <Skeleton className={"w-full h-[25rem] rounded-lg shadow-lg"} />
        }
      >
        <Carousel />
      </Suspense>
    </section>
  );
}

export default HomePage;
