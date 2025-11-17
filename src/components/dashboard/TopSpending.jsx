import React from "react";
import { formatCurrency } from "../../utils/format";

const TopSpending = ({ category, amount, emoji = "🍔" }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-[#D9E8E4] p-6">
      <h3 className="text-lg font-semibold text-[#163C30] mb-4">
        Top Spending
      </h3>
      <div className="text-center">
        <div className="text-3xl mb-2">{emoji}</div>
        <div className="font-medium text-[#222E2A]">{category}</div>
        <div className="text-2xl font-bold text-[#163C30] mt-2">
          {formatCurrency(amount)}
        </div>
      </div>
    </div>
  );
};

export default TopSpending;
