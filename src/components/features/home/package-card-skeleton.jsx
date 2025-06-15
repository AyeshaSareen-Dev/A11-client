import React from 'react'

export default function PackageCardSkeleton() {
  return (
    <div className="card w-full md:w-80 bg-blue-100 shadow-xl border border-blue-300 animate-pulse">
      <figure className="px-4 pt-4">
        <div className="rounded-lg w-full h-40 bg-gray-300"></div>
      </figure>
      <div className="card-body items-center text-center">
        <div className="h-6 w-3/4 bg-gray-300 rounded"></div>
        <div className="flex items-center gap-2 mt-2">
          <div className="rounded-full w-10 h-10 bg-gray-300"></div>
          <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
        </div>
        <div className="flex flex-col gap-1 mt-2">
          <div className="h-4 w-2/3 bg-gray-300 rounded"></div>
          <div className="h-4 w-2/3 bg-gray-300 rounded"></div>
          <div className="h-6 w-1/3 bg-gray-300 rounded"></div>
        </div>
        <div className="btn btn-primary mt-4 opacity-50 cursor-not-allowed">
          <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  );
}