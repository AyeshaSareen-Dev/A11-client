import { RotateCcw } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router";
import { Button } from "./button";

const ErrorFallback = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-between w-full h-[25rem] rounded-lg shadow-lg">
      <h2 className="text-4xl font-bold">Error</h2>
      <p className="mt-3 text-lg">Something went wrong</p>
      <Button
        size={"sm"}
        variant={"default"}
        onClick={() => navigate(0)}
        className="gap-1 bg-blue-500 hover:bg-blue-400 text-white text-sm"
      >
        <RotateCcw className="size-4" />
        Reload
      </Button>
    </div>
  );
};

export default ErrorFallback;
