import React from "react";
import { FaStar, FaCheckCircle, FaTruck, FaBox } from "react-icons/fa";
import { Link } from "react-router";

const ServiceCard = ({ service }) => {
  return (
    <div className="card  border border-gray-100 shadow-md hover:shadow-lg transition-all duration-300 rounded-xl overflow-hidden">
      <img
        src={service.thumbnail}
        alt={service.name}
        className="w-full h-44 object-cover"
      />
      <div className="p-5 text-left space-y-3">
        <h3 className="text-xl font-semibold ">{service.name}</h3>
        <p className="text-sm  line-clamp-2">{service.description}</p>
        <div className="flex flex-wrap gap-2 text-sm  mt-2">
          <span className="badge badge-outline">{service.techCategory}</span>
          <span className="badge badge-primary badge-outline">
            {service.frequency}
          </span>
        </div>

        <div className=" text-sm">
          <strong>Price:</strong> ${service.price.toFixed(2)}
        </div>

        {/* Features Preview */}
        <div className="text-sm  mt-2">
          <strong>Includes:</strong>
          <ul className="list-disc list-inside mt-1">
            {service.features.slice(0, 2).map((feat, i) => (
              <li key={i}>{feat}</li>
            ))}
            {service.features.length > 2 && <li>+ more</li>}
          </ul>
        </div>

        {/* Benefits */}
        <div className="flex flex-wrap gap-2 text-xs text-green-600 mt-2">
          {service.subscriptionBenefits.slice(0, 2).map((benefit, i) => (
            <span key={i} className="flex items-center gap-1">
              <FaCheckCircle className="text-green-500" /> {benefit}
            </span>
          ))}
        </div>

        {/* Ratings */}
        <div className="flex items-center text-sm mt-2 text-yellow-600">
          <FaStar className="mr-1" />
          <span>
            {service.ratings} ({service.totalReviews} reviews)
          </span>
        </div>

        <Link
          to={`/products/${service.id}`}
          className="mt-4 btn btn-outline btn-primary w-full"
        >
          View More
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
