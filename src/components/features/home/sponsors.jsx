import getSponsors from "@/api/get-sponsors";
import ErrorFallback from "@/components/ui/error-fallback";
import { useSuspenseQuery } from "@tanstack/react-query";
import React from "react";
import { Link } from "react-router";

const Sponsors = () => {
  const { data, error, isFetching } = useSuspenseQuery({
    queryKey: ["sponsors"],
    queryFn: getSponsors,
  });

  if (error && !isFetching) {
    return <ErrorFallback />;
  }

  return (
    <section className="bg-base-100 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-blue-500 mb-4">
          Meet Our Sponsors
        </h2>

        <div className="flex flex-row overflow-x-scroll gap-6">
          {data.map((sponsor, idx) => (
            <Link target="_blank" to={sponsor.website} key={idx}>
              <div className="card min-w-96 border shadow-md rounded-xl p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-semibold">{sponsor.name}</h3>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
