import cn from "@/utils/cn";
import React from "react";

// Variant classes based on DaisyUI
const variantClasses = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  accent: "btn-accent",
  ghost: "btn-ghost",
  outline: "btn-outline",
  link: "btn-link",
};

const sizeClasses = {
  sm: "btn-sm",
  md: "btn-md",
  lg: "btn-lg",
};

const Button = React.forwardRef(
  ({ className, disabled, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          "btn", // base DaisyUI class
          variantClasses[variant],
          sizeClasses[size],
          "rounded-full", // optional: match your style
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
