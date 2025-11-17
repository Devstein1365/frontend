import React, { useState, useRef } from "react";
import {
  Button,
  Input,
  Select,
  ConfirmModal,
  CurrencyInput,
  DatePicker,
} from "../components/ui";
import { formatCurrency } from "../utils/format";
import { FiPlus, FiEdit2, FiTrash2, FiDollarSign, FiGrid, FiList } from "react-icons/fi";

const IncomePage = () => {
  const idCounter = useRef(4);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // 'list' or 'grid'
  const [formData, setFormData] = useState({
    amount: "",
    source: "",
    category: "",
    paymentMethod: "cash",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });

  // Sample income data - will come from backend
  const [incomeList, setIncomeList] = useState([
    {
      id: 1,
      amount: 150000,
      source: "Main Job",
      category: "Salary",
      paymentMethod: "transfer",
      date: "2025-11-15",
      notes: "Monthly salary",
    },
    {
      id: 2,
      amount: 50000,
      source: "Freelance Project",
      category: "Client Work",
      paymentMethod: "transfer",
      date: "2025-11-10",
      notes: "Website development",
    },
    {
      id: 3,
      amount: 25000,
      source: "Side Business",
      category: "Business",
      paymentMethod: "cash",
      date: "2025-11-08",
      notes: "",
    },
  ]);

  const incomeCategories = [
    "Salary",
    "Client Work",
    "Business",
    "Allowance",
    "Investment",
    "Other",
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      // Update existing income
      setIncomeList(
        incomeList.map((item) =>
          item.id === editingId ? { ...formData, id: editingId } : item
        )
      );
      setEditingId(null);
    } else {
      // Add new income
      const newIncome = {
        ...formData,
        id: idCounter.current++,
        amount: parseFloat(formData.amount),
      };
      setIncomeList([newIncome, ...incomeList]);
    }
    resetForm();
  };

  const handleEdit = (income) => {
    setFormData(income);
    setEditingId(income.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    if (deleteId) {
      setIncomeList(incomeList.filter((item) => item.id !== deleteId));
      setDeleteId(null);
    }
  };

  const resetForm = () => {
    setFormData({
      amount: "",
      source: "",
      category: "",
      paymentMethod: "cash",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    });
    setShowForm(false);
  };

  const totalIncome = incomeList.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="bg-linear-to-br from-[#1E9F7C] to-[#14C9A6] rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg opacity-90 mb-1">
              Total Income (This Month)
            </h2>
            <p className="text-3xl font-bold">{formatCurrency(totalIncome)}</p>
            <p className="text-sm opacity-80 mt-2">
              {incomeList.length} income{" "}
              {incomeList.length === 1 ? "entry" : "entries"}
            </p>
          </div>
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <FiDollarSign size={32} />
          </div>
        </div>
      </div>

      {/* Add Income Button */}
      {!showForm && (
        <Button onClick={() => setShowForm(true)} className="w-full md:w-auto md:px-6">
          <FiPlus className="mr-2" size={18} /> Add New Income
        </Button>
      )}

      {/* Income Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-[#D9E8E4] p-6 max-w-4xl mx-auto">
          <h3 className="text-lg font-semibold text-[#163C30] mb-6">
            {editingId ? "Edit Income" : "Add New Income"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Amount */}
              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Amount (₦) *
                </label>
                <CurrencyInput
                  name="amount"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  min="0"
                />
              </div>

              {/* Source */}
              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Source *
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

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Category *
                </label>
                <Select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  options={incomeCategories}
                  placeholder="Select category"
                  required
                />
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Date *
                </label>
                <DatePicker
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Payment Method - Full Width */}
            <div>
              <label className="block text-sm font-medium text-[#222E2A] mb-2">
                Payment Method *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {["cash", "transfer"].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, paymentMethod: method })
                    }
                    className={`px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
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

            {/* Notes - Full Width */}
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
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={resetForm}
                className="flex-1 md:flex-none md:px-8"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 md:flex-none md:px-8">
                {editingId ? "Update Income" : "Add Income"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Income List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#163C30]">Income History</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-md transition-colors ${
                viewMode === "list"
                  ? "bg-[#1E9F7C] text-white"
                  : "bg-[#F2FBF9] text-[#163C30] hover:bg-[#D9E8E4]"
              }`}
              title="List view"
            >
              <FiList size={18} />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-md transition-colors ${
                viewMode === "grid"
                  ? "bg-[#1E9F7C] text-white"
                  : "bg-[#F2FBF9] text-[#163C30] hover:bg-[#D9E8E4]"
              }`}
              title="Grid view"
            >
              <FiGrid size={18} />
            </button>
          </div>
        </div>
        {incomeList.length === 0 ? (
          <div className="bg-white rounded-lg border border-[#D9E8E4] p-8 text-center">
            <FiDollarSign className="mx-auto text-[#6A6A6A] mb-3" size={48} />
            <p className="text-[#6A6A6A]">
              No income entries yet. Add your first one!
            </p>
          </div>
        ) : (
          <div
            className={`${
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                : "space-y-3"
            }`}
          >
            {incomeList.map((income) => (
              <div
                key={income.id}
                className="bg-white rounded-lg border border-[#D9E8E4] p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-[#163C30]">
                        {income.source}
                      </h4>
                      <span className="text-xs px-2 py-1 bg-[#F2FBF9] text-[#1E9F7C] rounded">
                        {income.category}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-[#17C964] mb-2">
                      +{formatCurrency(income.amount)}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-[#6A6A6A]">
                      <span>{new Date(income.date).toLocaleDateString()}</span>
                      <span className="capitalize">{income.paymentMethod}</span>
                    </div>
                    {income.notes && (
                      <p className="text-sm text-[#6A6A6A] mt-2">
                        {income.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(income)}
                      className="p-2 text-[#1E9F7C] hover:bg-[#F2FBF9] rounded-md transition-colors"
                      title="Edit"
                    >
                      <FiEdit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(income.id)}
                      className="p-2 text-[#F31260] hover:bg-[#FFEAEA] rounded-md transition-colors"
                      title="Delete"
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmDelete}
        title="Delete Income Entry"
        message="Are you sure you want to delete this income entry? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

export default IncomePage;
