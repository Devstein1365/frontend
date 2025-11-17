import React from "react";
import { Button } from "../ui";

const QuickActions = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-[#D9E8E4] p-6">
      <h3 className="text-lg font-semibold text-[#163C30] mb-4">
        Quick Actions
      </h3>
      <div className="space-y-2">
        <Button className="w-full" variant="secondary">
          Add Income
        </Button>
        <Button className="w-full" variant="ghost">
          Add Expense
        </Button>
        <Button className="w-full" variant="ghost">
          Record Transfer
        </Button>
      </div>
    </div>
  );
};

export default QuickActions;
