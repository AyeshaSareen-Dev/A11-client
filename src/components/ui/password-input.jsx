"use client";
import React, { useState } from "react";
import { Input } from "./input";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import cn from "@/utils/cn";
import { Button } from "./button";

const PasswordInput = ({ className, ...props }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex items-center">
      <Input
        type={open ? "text" : "password"}
        className={cn("pr-10", className)}
        {...props}
      />

      <Button
        type="button"
        variant={"ghost"}
        className="absolute right-0 cursor-pointer *:transition-all"
        onClick={() => setOpen((oldVal) => !oldVal)}
        size={"icon"}
      >
        <span className="relative">
          <FaEye
            className={cn(
              "absolute",
              open ? "opacity-0 rotate-180" : "opacity-100 rotate-0"
            )}
          />
          <FaEyeSlash
            className={cn(
              "",
              !open ? "opacity-0 rotate-180" : "opacity-100 rotate-0"
            )}
          />
        </span>
      </Button>
    </div>
  );
};

export default PasswordInput;
