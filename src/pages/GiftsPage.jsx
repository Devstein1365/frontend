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
import { FiPlus, FiEdit2, FiTrash2, FiGift, FiGrid, FiList } from "react-icons/fi";

const GiftsPage = () => {
  const idCounter = useRef(4);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [giftDirection, setGiftDirection] = useState("received");
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // 'list' or 'grid'
  const [formData, setFormData] = useState({
    amount: "",
    person: "",
    purpose: "",
    type: "cash",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });

  // Sample gift data - will come from backend
  const [giftList, setGiftList] = useState([
    {
      id: 1,
      amount: 20000,
      person: "Uncle Sam",
      purpose: "Birthday celebration",
      type: "cash",
      direction: "received",
      date: "2025-11-12",
      notes: "",
    },
    {
      id: 2,
      amount: 15000,
      person: "Sister Ada",
      purpose: "Wedding gift",
      type: "transfer",
      direction: "given",
      date: "2025-11-05",
      notes: "For her traditional wedding",
    },
    {
      id: 3,
      amount: 5000,
      person: "Friend John",
      purpose: "Housewarming",
      type: "cash",
      direction: "given",
      date: "2025-10-28",
      notes: "",
    },
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      // Update existing gift
      setGiftList(
        giftList.map((item) =>
          item.id === editingId
            ? {
                ...formData,
                id: editingId,
                amount: parseFloat(formData.amount),
                direction: giftDirection,
              }
            : item
        )
      );
      setEditingId(null);
    } else {
      // Add new gift
      const newGift = {
        ...formData,
        id: idCounter.current++,
        amount: parseFloat(formData.amount),
        direction: giftDirection,
      };
      setGiftList([newGift, ...giftList]);
    }
    resetForm();
  };

  const handleEdit = (gift) => {
    setFormData({
      amount: gift.amount.toString(),
      person: gift.person,
      purpose: gift.purpose,
      type: gift.type,
      date: gift.date,
      notes: gift.notes,
    });
    setGiftDirection(gift.direction);
    setEditingId(gift.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    if (deleteId) {
      setGiftList(giftList.filter((item) => item.id !== deleteId));
      setDeleteId(null);
    }
  };

  const resetForm = () => {
    setFormData({
      amount: "",
      person: "",
      purpose: "",
      type: "cash",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    });
    setGiftDirection("received");
    setShowForm(false);
  };

  const receivedGifts = giftList.filter((g) => g.direction === "received");
  const givenGifts = giftList.filter((g) => g.direction === "given");
  const totalReceived = receivedGifts.reduce(
    (sum, item) => sum + item.amount,
    0
  );
  const totalGiven = givenGifts.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-linear-to-br from-[#1E9F7C] to-[#14C9A6] rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg opacity-90 mb-1">Gifts Received</h2>
              <p className="text-3xl font-bold">
                {formatCurrency(totalReceived)}
              </p>
              <p className="text-sm opacity-80 mt-2">
                {receivedGifts.length}{" "}
                {receivedGifts.length === 1 ? "gift" : "gifts"}
              </p>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <FiGift size={24} />
            </div>
          </div>
        </div>

        <div className="bg-linear-to-br from-[#9353D3] to-[#17C964] rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg opacity-90 mb-1">Gifts Given</h2>
              <p className="text-3xl font-bold">{formatCurrency(totalGiven)}</p>
              <p className="text-sm opacity-80 mt-2">
                {givenGifts.length} {givenGifts.length === 1 ? "gift" : "gifts"}
              </p>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <FiGift size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Add Gift Button */}
      {!showForm && (
        <Button onClick={() => setShowForm(true)} className="w-full md:w-auto md:px-6">
          <FiPlus className="mr-2" size={18} /> Add New Gift
        </Button>
      )}

      {/* Gift Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-[#D9E8E4] p-6 max-w-4xl mx-auto">
          <h3 className="text-lg font-semibold text-[#163C30] mb-6">
            {editingId ? "Edit Gift" : "Add New Gift"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Gift Direction - Full Width */}
            <div>
              <label className="block text-sm font-medium text-[#222E2A] mb-2">
                Gift Direction *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {["received", "given"].map((direction) => (
                  <button
                    key={direction}
                    type="button"
                    onClick={() => setGiftDirection(direction)}
                    className={`px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                      giftDirection === direction
                        ? "bg-[#1E9F7C] text-white"
                        : "bg-[#F2FBF9] text-[#163C30] hover:bg-[#D9E8E4]"
                    }`}
                  >
                    {direction === "received" ? "🎁 Received" : "🎀 Given"}
                  </button>
                ))}
              </div>
            </div>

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

              {/* Person */}
              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  {giftDirection === "received" ? "From" : "To"} *
                </label>
                <Input
                  type="text"
                  name="person"
                  placeholder="e.g., Uncle John, Sister Mary"
                  value={formData.person}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Purpose */}
              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Purpose *
                </label>
                <Input
                  type="text"
                  name="purpose"
                  placeholder="e.g., Birthday, Wedding, Christmas"
                  value={formData.purpose}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Type *
                </label>
                <Select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  options={[
                    { value: "cash", label: "Cash" },
                    { value: "transfer", label: "Transfer" },
                  ]}
                  required
                />
              </div>

              {/* Date */}
              <div className="md:col-span-2">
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
                {editingId ? "Update Gift" : "Add Gift"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Gift List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#163C30]">Gift History</h3>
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
        {giftList.length === 0 ? (
          <div className="bg-white rounded-lg border border-[#D9E8E4] p-8 text-center">
            <FiGift className="mx-auto text-[#6A6A6A] mb-3" size={48} />
            <p className="text-[#6A6A6A]">
              No gift entries yet. Add your first one!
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
            {giftList.map((gift) => (
              <div
                key={gift.id}
                className="bg-white rounded-lg border border-[#D9E8E4] p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-[#163C30]">
                        {gift.person}
                      </h4>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          gift.direction === "received"
                            ? "bg-[#E7F9EE] text-[#17C964]"
                            : "bg-[#F3E8FF] text-[#9353D3]"
                        }`}
                      >
                        {gift.direction === "received" ? "Received" : "Given"}
                      </span>
                      <span className="text-xs px-2 py-1 rounded bg-[#F2FBF9] text-[#163C30]">
                        {gift.type === "cash" ? "💵 Cash" : "💳 Transfer"}
                      </span>
                    </div>
                    <p
                      className={`text-2xl font-bold mb-2 ${
                        gift.direction === "received"
                          ? "text-[#17C964]"
                          : "text-[#9353D3]"
                      }`}
                    >
                      {gift.direction === "received" ? "+" : "-"}
                      {formatCurrency(gift.amount)}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-[#6A6A6A]">
                      <span>
                        <span className="font-medium">Purpose:</span>{" "}
                        {gift.purpose}
                      </span>
                      <span>•</span>
                      <span>{new Date(gift.date).toLocaleDateString()}</span>
                    </div>
                    {gift.notes && (
                      <p className="text-sm text-[#6A6A6A] mt-1">{gift.notes}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(gift)}
                      className="p-2 text-[#1E9F7C] hover:bg-[#F2FBF9] rounded-md transition-colors"
                      title="Edit"
                    >
                      <FiEdit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(gift.id)}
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
        title="Delete Gift Entry"
        message="Are you sure you want to delete this gift entry? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

export default GiftsPage;
