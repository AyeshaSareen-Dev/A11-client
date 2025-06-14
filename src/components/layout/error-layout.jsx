import React from "react";
import { Link } from "react-router";

export default function ErrorLayout() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center gap-6 my-10  w-4/5 mx-auto rounded-lg px-16 py-12">
      <img
        src={"/404-not-found.jpg"}
        alt=""
        className="max-w-64 sm:max-w-xs md:max-w-sm lg:max-w-md xl:max-w-lg 2xl:max-w-1/2 border rounded-xl border-gray-300"
      />
      <h1 className="text-5xl font-extrabold text-red-500">
        404 - Page Not Found
      </h1>
      <p className="">
        Oops! The page you&apos;re looking for doesn&apos;t exist.
      </p>

      <Link to="/">
        <button className="btn btn-primary">Go Home</button>
      </Link>
    </section>
  );
}
