import getTestimonials from "@/api/get-testimonials";
import ErrorFallback from "@/components/ui/error-fallback";
import { useSuspenseQuery } from "@tanstack/react-query";
import React from "react";

const Testimonials = () => {
  const {data, error, isFetching} = useSuspenseQuery({
    queryKey: ['testimonials'],
    queryFn: getTestimonials,
  })

  if(error && !isFetching) {
    return <ErrorFallback />;
  }

  return (
    <section className="bg-base-100 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-blue-500 mb-4">Reviews</h2>
        <p className="text-lg  mb-10">
          Join our community to share your garden experiences and get inspired by other gardeners.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {data.map((user, idx) => (
            <div
              key={idx}
              className="card  shadow-md rounded-xl p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={user.image}
                  alt={user.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold">{user.name}</h3>
                </div>
              </div>
              <p className=" italic">“{user.feedback}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
