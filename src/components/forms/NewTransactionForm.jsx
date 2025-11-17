import React, { useState } from "react";
import { Button, Input } from "../ui";
import {
  FiDollarSign,
  FiCreditCard,
  FiSend,
  FiGift,
  FiAlertCircle,
} from "react-icons/fi";

const TransactionTypeSelector = ({ activeType, setActiveType }) => {
  const types = [
    {
      id: "income",
      label: "Income",
      icon: FiDollarSign,
      color: "text-[#17C964]",
    },
    {
      id: "expense",
      label: "Expense",
      icon: FiCreditCard,
      color: "text-[#F31260]",
    },
    {
      id: "transfer",
      label: "Transfer",
      icon: FiSend,
      color: "text-[#1E9F7C]",
    },
    { id: "gift", label: "Gift", icon: FiGift, color: "text-[#F5A524]" },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 mb-6">
      {types.map((type) => {
        const Icon = type.icon;
        return (
          <button
            key={type.id}
            onClick={() => setActiveType(type.id)}
            className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
              activeType === type.id
                ? "border-[#1E9F7C] bg-[#F2FBF9]"
                : "border-[#D9E8E4] hover:border-[#1E9F7C]"
            }`}
          >
            <Icon className={type.color} size={24} />
            <span className="text-xs font-medium text-[#163C30]">
              {type.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

const NewTransactionForm = ({ onClose, onSubmit, initialType = "income" }) => {
  const [transactionType, setTransactionType] = useState(initialType);
  const [formData, setFormData] = useState({
    amount: "",
    source: "",
    category: "",
    paymentMethod: "cash",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, type: transactionType });
    onClose();
  };

  // Categories based on transaction type
  const incomeCategories = [
    "Salary",
    "Client Work",
    "Business",
    "Allowance",
    "Investment",
    "Other",
  ];
  const expenseCategories = [
    "Food",
    "Transport",
    "Data",
    "Subscription",
    "School",
    "Shopping",
    "Bills",
    "Other",
  ];
  const giftCategories = [
    "Birthday",
    "Support",
    "Celebration",
    "Donation",
    "Other",
  ];

  const getCategories = () => {
    switch (transactionType) {
      case "income":
        return incomeCategories;
      case "expense":
        return expenseCategories;
      case "gift":
        return giftCategories;
      default:
        return [];
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Transaction Type Selector */}
      <TransactionTypeSelector
        activeType={transactionType}
        setActiveType={setTransactionType}
      />

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium text-[#222E2A] mb-1">
          Amount (₦)
        </label>
        <Input
          type="number"
          name="amount"
          placeholder="0.00"
          value={formData.amount}
          onChange={handleChange}
          required
          min="0"
          step="0.01"
        />
      </div>

      {/* Dynamic Field based on type */}
      {transactionType === "income" && (
        <div>
          <label className="block text-sm font-medium text-[#222E2A] mb-1">
            Source
          </label>
          <Input
            type="text"
            name="source"
            placeholder="e.g., Main Job, Freelance"
            value={formData.source}
            onChange={handleChange}
            required
          />
        </div>
      )}

      {transactionType === "transfer" && (
        <div>
          <label className="block text-sm font-medium text-[#222E2A] mb-1">
            Recipient/Sender Name
          </label>
          <Input
            type="text"
            name="source"
            placeholder="e.g., John Doe"
            value={formData.source}
            onChange={handleChange}
            required
          />
        </div>
      )}

      {transactionType === "gift" && (
        <div>
          <label className="block text-sm font-medium text-[#222E2A] mb-1">
            From/To
          </label>
          <Input
            type="text"
            name="source"
            placeholder="Person's name"
            value={formData.source}
            onChange={handleChange}
            required
          />
        </div>
      )}

      {/* Category */}
      {transactionType !== "transfer" && (
        <div>
          <label className="block text-sm font-medium text-[#222E2A] mb-1">
            Category
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border border-[#D9E8E4] rounded-md px-3 py-2 bg-white text-[#222E2A] focus:outline-none focus:ring-2 focus:ring-[#14C9A6]"
            required
          >
            <option value="">Select category</option>
            {getCategories().map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Payment Method */}
      <div>
        <label className="block text-sm font-medium text-[#222E2A] mb-1">
          Payment Method
        </label>
        <div className="flex gap-2">
          {["cash", "transfer", "pos"].map((method) => (
            <button
              key={method}
              type="button"
              onClick={() =>
                setFormData({ ...formData, paymentMethod: method })
              }
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                formData.paymentMethod === method
                  ? "bg-[#1E9F7C] text-white"
                  : "bg-[#F2FBF9] text-[#163C30] hover:bg-[#D9E8E4]"
              }`}
            >
              {method.charAt(0).toUpperCase() + method.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-medium text-[#222E2A] mb-1">
          Date
        </label>
        <Input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-[#222E2A] mb-1">
          Notes (Optional)
        </label>
        <textarea
          name="notes"
          placeholder="Add any additional details..."
          value={formData.notes}
          onChange={handleChange}
          rows="3"
          className="w-full border border-[#D9E8E4] rounded-md px-3 py-2 bg-white text-[#222E2A] placeholder-[#6A6A6A] focus:outline-none focus:ring-2 focus:ring-[#14C9A6]"
        />
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="ghost"
          onClick={onClose}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          Add Transaction
        </Button>
      </div>
    </form>
  );
};

export default NewTransactionForm;
