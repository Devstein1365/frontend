import React from "react";
import { formatCurrency } from "../../utils/format";
import { FiDollarSign, FiCreditCard, FiSend, FiGift } from "react-icons/fi";

const TransactionList = ({ transactions, onViewAll }) => {
  const getIcon = (type) => {
    switch (type) {
      case "income":
        return <FiDollarSign />;
      case "expense":
        return <FiCreditCard />;
      case "transfer":
        return <FiSend />;
      case "gift":
        return <FiGift />;
      default:
        return <FiDollarSign />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-[#D9E8E4] p-6">
      <h3 className="text-lg font-semibold text-[#163C30] mb-4">
        Recent Transactions
      </h3>
      <div className="space-y-3">
        {transactions.length === 0 ? (
          <div className="text-sm text-[#6A6A6A] text-center py-8">
            No transactions yet — connect to backend to fetch.
          </div>
        ) : (
          transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-3 bg-[#F2FBF9] rounded-md hover:bg-[#F4F8F7] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.amount > 0
                      ? "bg-[#E7F9EE] text-[#17C964]"
                      : "bg-[#FFEAEA] text-[#F31260]"
                  }`}
                >
                  {getIcon(transaction.type)}
                </div>
                <div>
                  <div className="font-medium text-[#222E2A]">
                    {transaction.category}
                  </div>
                  <div className="text-xs text-[#6A6A6A]">
                    {new Date(transaction.date).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div
                className={`font-semibold ${
                  transaction.amount > 0 ? "text-[#17C964]" : "text-[#F31260]"
                }`}
              >
                {formatCurrency(Math.abs(transaction.amount))}
              </div>
            </div>
          ))
        )}
      </div>
      <button
        onClick={onViewAll}
        className="w-full mt-4 text-[#1E9F7C] hover:text-[#14C9A6] text-sm font-medium"
      >
        View all transactions →
      </button>
    </div>
  );
};

export default TransactionList;
