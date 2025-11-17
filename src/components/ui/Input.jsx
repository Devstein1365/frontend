import React from "react";

const Input = ({ className = "", ...props }) => {
  return (
    <input
      className={`w-full border border-[#D9E8E4] rounded-md px-3 py-2 bg-white text-[#222E2A] placeholder-[#6A6A6A] focus:outline-none focus:ring-2 focus:ring-[#14C9A6] ${className}`}
      {...props}
    />
  );
};

export default Input;
