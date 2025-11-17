import React from "react";

const Alert = ({ type = "info", children, className = "" }) => {
  const styles = {
    info: "bg-[#F2FBF9] text-[#163C30] border border-[#D9E8E4]",
    success: "bg-[#E7F9EE] text-[#17C964] border border-[#D9E8E4]",
    warning: "bg-[#FFF7ED] text-[#F5A524] border border-[#D9E8E4]",
    error: "bg-[#FFEAEA] text-[#F31260] border border-[#D9E8E4]",
  };

  return (
    <div
      className={`p-3 rounded-md ${styles[type] || styles.info} ${className}`}
    >
      {children}
    </div>
  );
};

export default Alert;
