import React from "react";

export default function PackageCard({ data }) {
  return (
    <div className="card w-full md:w-80 bg-blue-100 shadow-xl border border-blue-300 hover:shadow-2xl transition-shadow duration-300">
      <figure className="px-4 pt-4">
        <img
          src={data.image || "https://via.placeholder.com/150"}
          alt={data.name}
          className="rounded-lg w-full h-40 object-cover border-4 border-blue-400"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title text-blue-800 text-xl font-semibold">
          {data.name}
        </h2>
        <div className="flex items-center gap-2 mt-2">
          <img
            src={data.guide_photo || "https://via.placeholder.com/40"}
            alt={data.guide_name}
            className="rounded-full w-10 h-10 object-cover border-2 border-blue-400"
          />
          <p className="text-sm text-blue-600">{data.guide_name}</p>
        </div>
        <div className="flex flex-col gap-1 mt-2">
          <p className="text-sm text-blue-600">
            <span className="font-medium">Duration: </span>
            {data.duration}
          </p>
          <p className="text-sm text-blue-600">
            <span className="font-medium">Departure: </span>
            {data.departure_date}
          </p>
          <p className="text-lg font-bold text-blue-800">
            ${data.price.toFixed(2)}
          </p>
        </div>
        <button className="btn btn-primary mt-4">View Details</button>
      </div>
    </div>
  );
}
