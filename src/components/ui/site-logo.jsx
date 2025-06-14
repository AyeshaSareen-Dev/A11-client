import React from "react";
import { Link } from "react-router";
import "react-tooltip/dist/react-tooltip.css";
import { Tooltip } from "react-tooltip";
import cn from "@/utils/cn";

const SiteLogo = ({ className }) => {
  return (
    <img src="/logo.png" alt="logo" className={cn("w-10 h-8", className)} />
  );
};

export default SiteLogo;
