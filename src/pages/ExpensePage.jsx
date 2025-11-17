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
import { FiPlus, FiEdit2, FiTrash2, FiCreditCard, FiGrid, FiList } from "react-icons/fi";

const ExpensePage = () => {
  const idCounter = useRef(4);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // 'list' or 'grid'
  const [formData, setFormData] = useState({
    amount: "",
    type: "",
    category: "",
    paymentMethod: "cash",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });

  // Sample expense data - will come from backend
  const [expenseList, setExpenseList] = useState([
    {
      id: 1,
      amount: 5500,
      type: "Food",
      category: "Food",
      paymentMethod: "pos",
      date: "2025-11-14",
      notes: "Lunch at restaurant",
    },
    {
      id: 2,
      amount: 2000,
      type: "Transport",
      category: "Transport",
      paymentMethod: "cash",
      date: "2025-11-14",
      notes: "Uber to office",
    },
    {
      id: 3,
      amount: 3500,
      type: "Data",
      category: "Data",
      paymentMethod: "transfer",
      date: "2025-11-13",
      notes: "Monthly data subscription",
    },
  ]);

  const expenseCategories = [
    "Food",
    "Transport",
    "Data",
    "Subscription",
    "School",
    "Shopping",
    "Bills",
    "Entertainment",
    "Health",
    "Other",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      // Update existing expense
      setExpenseList(
        expenseList.map((item) =>
          item.id === editingId
            ? {
                ...formData,
                id: editingId,
                amount: parseFloat(formData.amount),
              }
            : item
        )
      );
      setEditingId(null);
    } else {
      // Add new expense
      const newExpense = {
        ...formData,
        id: idCounter.current++,
        amount: parseFloat(formData.amount),
      };
      setExpenseList([newExpense, ...expenseList]);
    }
    resetForm();
  };

  const handleEdit = (expense) => {
    setFormData({
      amount: expense.amount.toString(),
      type: expense.type,
      category: expense.category,
      paymentMethod: expense.paymentMethod,
      date: expense.date,
      notes: expense.notes,
    });
    setEditingId(expense.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    if (deleteId) {
      setExpenseList(expenseList.filter((item) => item.id !== deleteId));
      setDeleteId(null);
    }
  };

  const resetForm = () => {
    setFormData({
      amount: "",
      type: "",
      category: "",
      paymentMethod: "cash",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    });
    setShowForm(false);
  };

  const totalExpenses = expenseList.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="bg-linear-to-br from-[#F31260] to-[#F5A524] rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg opacity-90 mb-1">
              Total Expenses (This Month)
            </h2>
            <p className="text-3xl font-bold">
              {formatCurrency(totalExpenses)}
            </p>
            <p className="text-sm opacity-80 mt-2">
              {expenseList.length} expense{" "}
              {expenseList.length === 1 ? "entry" : "entries"}
            </p>
          </div>
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <FiCreditCard size={32} />
          </div>
        </div>
      </div>

      {/* Add Expense Button */}
      {!showForm && (
        <Button onClick={() => setShowForm(true)} className="w-full md:w-auto md:px-6">
          <FiPlus className="mr-2" size={18} /> Add New Expense
        </Button>
      )}

      {/* Expense Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-[#D9E8E4] p-6 max-w-4xl mx-auto">
          <h3 className="text-lg font-semibold text-[#163C30] mb-6">
            {editingId ? "Edit Expense" : "Add New Expense"}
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

              {/* Type/Description */}
              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Type/Description *
                </label>
                <Input
                  type="text"
                  name="type"
                  placeholder="e.g., Lunch, Uber ride, Netflix"
                  value={formData.type}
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
                  options={expenseCategories}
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
              <div className="grid grid-cols-3 gap-3">
                {["cash", "pos", "transfer"].map((method) => (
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
                    {method.toUpperCase()}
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
                {editingId ? "Update Expense" : "Add Expense"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Expense List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#163C30]">
            Expense History
          </h3>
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
        {expenseList.length === 0 ? (
          <div className="bg-white rounded-lg border border-[#D9E8E4] p-8 text-center">
            <FiCreditCard className="mx-auto text-[#6A6A6A] mb-3" size={48} />
            <p className="text-[#6A6A6A]">
              No expense entries yet. Add your first one!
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
            {expenseList.map((expense) => (
              <div
                key={expense.id}
                className="bg-white rounded-lg border border-[#D9E8E4] p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-[#163C30]">
                        {expense.type}
                      </h4>
                      <span className="text-xs px-2 py-1 bg-[#FFEAEA] text-[#F31260] rounded">
                        {expense.category}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-[#F31260] mb-2">
                      -{formatCurrency(expense.amount)}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-[#6A6A6A]">
                      <span>{new Date(expense.date).toLocaleDateString()}</span>
                      <span className="capitalize">{expense.paymentMethod}</span>
                    </div>
                    {expense.notes && (
                      <p className="text-sm text-[#6A6A6A] mt-2">
                        {expense.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(expense)}
                      className="p-2 text-[#1E9F7C] hover:bg-[#F2FBF9] rounded-md transition-colors"
                      title="Edit"
                    >
                      <FiEdit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(expense.id)}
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
        title="Delete Expense Entry"
        message="Are you sure you want to delete this expense entry? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

export default ExpensePage;
