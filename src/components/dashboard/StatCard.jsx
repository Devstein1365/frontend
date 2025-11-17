import React from "react";
import { formatCurrency } from "../../utils/format";

const StatCard = ({ label, value, subtext, variant = "default" }) => {
  const variants = {
    default: "bg-white border border-[#D9E8E4]",
    gradient: "bg-linear-to-br from-[#1E9F7C] to-[#14C9A6] text-white",
  };

  const subtextColors = {
    success: "text-[#17C964]",
    error: "text-[#F31260]",
    neutral: "text-[#6A6A6A]",
    white: "opacity-80",
  };

  return (
    <div className={`p-6 rounded-lg shadow-sm ${variants[variant]}`}>
      <div
        className={`text-sm mb-1 ${
          variant === "gradient" ? "opacity-90" : "text-[#6A6A6A]"
        }`}
      >
        {label}
      </div>
      <div
        className={`text-2xl font-bold ${
          variant === "gradient" ? "" : "text-[#163C30]"
        }`}
      >
        {formatCurrency(value)}
      </div>
      {subtext && (
        <div
          className={`text-xs mt-2 ${
            subtextColors[subtext.type] || subtextColors.neutral
          }`}
        >
          {subtext.text}
        </div>
      )}
    </div>
  );
};

export default StatCard;
