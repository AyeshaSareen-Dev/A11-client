import React from "react";
import cn from "../../utils/cn";

const TextAvatar = ({ text, className }) => {
  return (
    <p
      className={cn(
        "w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold uppercase",
        className
      )}
    >
      {(text ?? "A")
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)}
    </p>
  );
};

export default TextAvatar;
