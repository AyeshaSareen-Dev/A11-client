import SiteLoading from "@/components/ui/site-loading";
import useAuth from "@/hooks/useAuth";
import React from "react";
import { useLoaderData, useNavigate } from "react-router";

function PackageDetailsPage() {
  const { user } = useAuth();
  const data = useLoaderData();

  const navigate = useNavigate();

  if (!user) return <SiteLoading />;

  if (!data) {
    navigate("/");
    return null;
  }

  const pkg = data.payload;

  return (
    <div className="min-h-screen rounded-lg overflow-clip">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center px-4">
            {pkg.name}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="card border-t-0 border rounded-t-none border-gray-300 pb-4">
        <div className="card-body">
          {/* Package Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Trip Details
              </h2>
              <div className="space-y-4">
                <p>
                  <span className="font-medium">Duration:</span> {pkg.duration}
                </p>
                <p>
                  <span className="font-medium">Departure Location:</span>{" "}
                  {pkg.departure_location}
                </p>
                <p>
                  <span className="font-medium">Destination:</span>{" "}
                  {pkg.destination}
                </p>
                <p>
                  <span className="font-medium">Price:</span> $
                  {pkg.price.toLocaleString()}
                </p>
                <p>
                  <span className="font-medium">Departure Date:</span>{" "}
                  {new Date(pkg.departure_date).toLocaleDateString()}
                </p>
                {pkg.contact_number && (
                  <p>
                    <span className="font-medium">Contact:</span>{" "}
                    {pkg.contact_number}
                  </p>
                )}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                About This Trip
              </h2>
              <p className="leading-relaxed">
                {pkg.description ||
                  "Discover the wonders of this destination with a carefully curated experience."}
              </p>
            </div>
          </div>

          {/* Guide Profile */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-semibold mb-4">Meet Your Guide</h2>
            <div className="flex items-center space-x-6 p-6 rounded-xl hover:shadow-md transition-shadow duration-300">
              <img
                src={pkg.guide_photo}
                alt={pkg.guide_name}
                className="w-20 h-20 rounded-full object-cover"
              />
              <div>
                <h3 className="text-xl font-semibold">{pkg.guide_name}</h3>
                <p>{pkg.guide_email}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors duration-300">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default PackageDetailsPage;
