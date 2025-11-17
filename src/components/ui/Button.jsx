import React from "react";

const Button = ({
  children,
  className = "",
  variant = "primary",
  ...props
}) => {
  const base = "px-4 py-2 rounded-md font-medium transition-colors";
  const variants = {
    primary: "bg-[#1E9F7C] text-white hover:bg-[#14C9A6]",
    secondary: "bg-[#0E7F61] text-white hover:opacity-95",
    ghost:
      "bg-transparent text-[#163C30] border border-transparent hover:bg-[#F2FBF9]",
  };

  return (
    <button
      className={`${base} ${
        variants[variant] || variants.primary
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
