import TourGridSkeleton from "@/components/features/common/tour-grid-skeleton";
import Carousel from "@/components/features/home/carousel";
import Featured from "@/components/features/home/featured";
import Newsletter from "@/components/features/home/newsletter";
import Recent from "@/components/features/home/recent";
import Sponsors from "@/components/features/home/sponsors";
import Testimonials from "@/components/features/home/testimonials";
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
      
      <Featured />

      <Recent />

      <Suspense fallback={<TourGridSkeleton cards={3} />}>
        <Testimonials/>
      </Suspense>

      <Suspense fallback={<TourGridSkeleton cards={3} />}>
        <Sponsors/>
      </Suspense>

      <Newsletter/>
    </section>
  );
}

export default HomePage;
