import React from "react";

function AboutUsPage() {
  return (
    <div className="min-h-screen bg-base-100 flex flex-col">
      {/* Hero Section */}
      <div className="hero flex-grow bg-base-100">
        <div className="hero-content text-center">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold text-gray-800 mb-6">
              About BookTrip
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              BookTrip is your go-to platform for discovering and booking
              unforgettable travel experiences. We simplify trip planning by
              offering curated travel packages and personalized recommendations,
              making your next adventure seamless and exciting.
            </p>
            <a href="/register" className="btn btn-primary btn-lg">
              Explore Travel Packages
            </a>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 bg-base-200">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Our Mission
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card bg-white shadow-lg">
              <div className="card-body p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Inspire
                </h3>
                <p className="text-gray-600">
                  We ignite wanderlust with handpicked travel packages that
                  spark excitement for new destinations.
                </p>
              </div>
            </div>
            <div className="card bg-white shadow-lg">
              <div className="card-body p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Simplify
                </h3>
                <p className="text-gray-600">
                  BookTrip streamlines trip planning, offering seamless booking
                  and tailored recommendations.
                </p>
              </div>
            </div>
            <div className="card bg-white shadow-lg">
              <div className="card-body p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Connect
                </h3>
                <p className="text-gray-600">
                  We connect travelers with a community to share tips, stories,
                  and unforgettable experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Meet the Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card bg-base-200 shadow-lg">
              <div className="card-body p-4 items-center text-center">
                <div className="avatar">
                  <div className="w-24 rounded-full ring-2 ring-primary ring-offset-2">
                    <img
                      src="https://via.placeholder.com/150"
                      alt="Team Member 1"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mt-4">
                  Alex Harper
                </h3>
                <p className="text-gray-600">Founder & Travel Enthusiast</p>
                <p className="text-gray-600 mt-2 text-sm">
                  Alex launched BookTrip to inspire travelers with curated
                  journeys and seamless planning.
                </p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-lg">
              <div className="card-body p-4 items-center text-center">
                <div className="avatar">
                  <div className="w-24 rounded-full ring-2 ring-primary ring-offset-2">
                    <img
                      src="https://via.placeholder.com/150"
                      alt="Team Member 2"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mt-4">
                  Sam Carter
                </h3>
                <p className="text-gray-600">Tech Lead & Explorer</p>
                <p className="text-gray-600 mt-2 text-sm">
                  Sam builds the tech behind BookTrip, driven by a passion for
                  travel and innovation.
                </p>
              </div>
            </div>
            <div className="card bg-base-200 shadow-lg">
              <div className="card-body p-4 items-center text-center">
                <div className="avatar">
                  <div className="w-24 rounded-full ring-2 ring-primary ring-offset-2">
                    <img
                      src="https://via.placeholder.com/150"
                      alt="Team Member 3"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mt-4">
                  Jamie Quinn
                </h3>
                <p className="text-gray-600">Community Manager & Adventurer</p>
                <p className="text-gray-600 mt-2 text-sm">
                  Jamie connects travelers, sharing tips and stories to enhance
                  every journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUsPage;
