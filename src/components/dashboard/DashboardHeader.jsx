import React from "react";
import { Button } from "../ui";

const DashboardHeader = ({ title, subtitle, onNewTransaction }) => {
  return (
    <header className="bg-white border-b border-[#D9E8E4] px-8 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-semibold text-[#163C30]">{title}</h2>
        <p className="text-sm text-[#6A6A6A]">{subtitle}</p>
      </div>
      <Button onClick={onNewTransaction}>+ New Transaction</Button>
    </header>
  );
};

export default DashboardHeader;
