import React from "react";
import Lottie from "react-lottie";
import SearchingAnimation from "@/assets/anim/searching.json";
import cn from "@/utils/cn";

/**
 * 
 * @param {{className?: string}} param0 
 * @returns 
 */
const SearchingAnim = ({className}) => {
  return (
    <section className={cn("min-h-screen flex flex-col items-center justify-center gap-6 my-10  w-4/5 mx-auto rounded-lg px-16 py-12", className)}>
      <Lottie
        style={{ width: "200px", height: "200px" }}
        options={{
          loop: true,
          autoplay: true,
          animationData: SearchingAnimation,
          rendererSettings: {
            preserveAspectRatio: "xMidYMid slice",
          },
        }}
      />
    </section>
  );
};

export default SearchingAnim;
