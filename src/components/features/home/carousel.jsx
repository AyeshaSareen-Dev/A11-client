"use server";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaCheckCircle } from "react-icons/fa";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import getHeroData from "@/api/get-hero-data";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import ErrorFallback from "@/components/ui/error-fallback";

const Carousel = () => {
  const { data, isFetching, error } = useSuspenseQuery({
    queryKey: ["hero"],
    queryFn: getHeroData,
  });

  if (!data || (error && !isFetching)) {
    return (
      <ErrorFallback/>
    );
  }

  return (
    <div className="relative w-full h-[25rem] rounded-lg shadow-lg overflow-clip">
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-full h-full"
      >
        {data.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <img
                src={slide.image}
                className="w-full h-full object-cover"
                alt={slide.title}
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white px-6 py-10">
                <h2 className="text-4xl font-bold">{slide.title}</h2>
                <p className="mt-3 text-lg max-w-lg text-pretty">
                  {slide.subtitle}
                </p>

                <Link to={slide.buttonLink}>
                  <button className="btn btn-success mt-6 text-white">
                    {slide.buttonText}
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Carousel;
