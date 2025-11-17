import React, { useState, useRef } from "react";
import {
  Button,
  Input,
  ConfirmModal,
  CurrencyInput,
  DatePicker,
} from "../components/ui";
import { formatCurrency } from "../utils/format";
import { FiPlus, FiEdit2, FiTrash2, FiSend } from "react-icons/fi";

const TransfersPage = () => {
  const idCounter = useRef(4);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [transferDirection, setTransferDirection] = useState("sent");
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // 'list' or 'grid'
  const [formData, setFormData] = useState({
    amount: "",
    name: "",
    bank: "",
    purpose: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });

  // Sample transfer data - will come from backend
  const [transferList, setTransferList] = useState([
    {
      id: 1,
      amount: 10000,
      name: "Chukwu",
      bank: "GTBank",
      purpose: "Loan repayment",
      direction: "sent",
      date: "2025-11-13",
      notes: "",
    },
    {
      id: 2,
      amount: 25000,
      name: "Ada Johnson",
      bank: "Access Bank",
      purpose: "Payment for services",
      direction: "received",
      date: "2025-11-10",
      notes: "Website design payment",
    },
    {
      id: 3,
      amount: 5000,
      name: "David",
      bank: "First Bank",
      purpose: "Contribution",
      direction: "sent",
      date: "2025-11-08",
      notes: "Group contribution",
    },
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      // Update existing transfer
      setTransferList(
        transferList.map((item) =>
          item.id === editingId
            ? {
                ...formData,
                id: editingId,
                amount: parseFloat(formData.amount),
                direction: transferDirection,
              }
            : item
        )
      );
      setEditingId(null);
    } else {
      // Add new transfer
      const newTransfer = {
        ...formData,
        id: idCounter.current++,
        amount: parseFloat(formData.amount),
        direction: transferDirection,
      };
      setTransferList([newTransfer, ...transferList]);
    }
    resetForm();
  };

  const handleEdit = (transfer) => {
    setFormData({
      amount: transfer.amount.toString(),
      name: transfer.name,
      bank: transfer.bank,
      purpose: transfer.purpose,
      date: transfer.date,
      notes: transfer.notes,
    });
    setTransferDirection(transfer.direction);
    setEditingId(transfer.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    if (deleteId) {
      setTransferList(transferList.filter((item) => item.id !== deleteId));
      setDeleteId(null);
    }
  };

  const resetForm = () => {
    setFormData({
      amount: "",
      name: "",
      bank: "",
      purpose: "",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    });
    setTransferDirection("sent");
    setShowForm(false);
  };

  const sentTransfers = transferList.filter((t) => t.direction === "sent");
  const receivedTransfers = transferList.filter(
    (t) => t.direction === "received"
  );
  const totalSent = sentTransfers.reduce((sum, item) => sum + item.amount, 0);
  const totalReceived = receivedTransfers.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-linear-to-br from-[#F31260] to-[#F5A524] rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg opacity-90 mb-1">Sent Transfers</h2>
              <p className="text-3xl font-bold">{formatCurrency(totalSent)}</p>
              <p className="text-sm opacity-80 mt-2">
                {sentTransfers.length}{" "}
                {sentTransfers.length === 1 ? "transfer" : "transfers"}
              </p>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <FiSend size={24} />
            </div>
          </div>
        </div>

        <div className="bg-linear-to-br from-[#1E9F7C] to-[#14C9A6] rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg opacity-90 mb-1">Received Transfers</h2>
              <p className="text-3xl font-bold">
                {formatCurrency(totalReceived)}
              </p>
              <p className="text-sm opacity-80 mt-2">
                {receivedTransfers.length}{" "}
                {receivedTransfers.length === 1 ? "transfer" : "transfers"}
              </p>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <FiSend size={24} className="rotate-180" />
            </div>
          </div>
        </div>
      </div>

      {/* Add Transfer Button */}
      {!showForm && (
        <Button onClick={() => setShowForm(true)} className="w-full md:w-auto md:px-6">
          <FiPlus className="mr-2" size={18} /> Add New Transfer
        </Button>
      )}

      {/* Transfer Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-[#D9E8E4] p-6 max-w-4xl mx-auto">
          <h3 className="text-lg font-semibold text-[#163C30] mb-6">
            {editingId ? "Edit Transfer" : "Add New Transfer"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Transfer Direction - Full Width */}
            <div>
              <label className="block text-sm font-medium text-[#222E2A] mb-2">
                Transfer Direction *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {["sent", "received"].map((direction) => (
                  <button
                    key={direction}
                    type="button"
                    onClick={() => setTransferDirection(direction)}
                    className={`px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                      transferDirection === direction
                        ? "bg-[#1E9F7C] text-white"
                        : "bg-[#F2FBF9] text-[#163C30] hover:bg-[#D9E8E4]"
                    }`}
                  >
                    {direction === "sent" ? "💸 Sent" : "💰 Received"}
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

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  {transferDirection === "sent"
                    ? "Receiver Name"
                    : "Sender Name"}{" "}
                  *
                </label>
                <Input
                  type="text"
                  name="name"
                  placeholder="e.g., John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Bank */}
              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Bank *
                </label>
                <Input
                  type="text"
                  name="bank"
                  placeholder="e.g., GTBank, Access Bank"
                  value={formData.bank}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Purpose */}
              <div>
                <label className="block text-sm font-medium text-[#222E2A] mb-1">
                  Purpose
                </label>
                <Input
                  type="text"
                  name="purpose"
                  placeholder="e.g., Payment, Loan, Gift"
                  value={formData.purpose}
                  onChange={handleChange}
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
                {editingId ? "Update Transfer" : "Add Transfer"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Transfer List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#163C30]">
            Transfer History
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
        {transferList.length === 0 ? (
          <div className="bg-white rounded-lg border border-[#D9E8E4] p-8 text-center">
            <FiSend className="mx-auto text-[#6A6A6A] mb-3" size={48} />
            <p className="text-[#6A6A6A]">
              No transfer entries yet. Add your first one!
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
            {transferList.map((transfer) => (
              <div
                key={transfer.id}
                className="bg-white rounded-lg border border-[#D9E8E4] p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-[#163C30]">
                        {transfer.name}
                      </h4>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          transfer.direction === "sent"
                            ? "bg-[#FFEAEA] text-[#F31260]"
                            : "bg-[#E7F9EE] text-[#17C964]"
                        }`}
                      >
                        {transfer.direction === "sent" ? "Sent" : "Received"}
                      </span>
                    </div>
                    <p
                      className={`text-2xl font-bold mb-2 ${
                        transfer.direction === "sent"
                          ? "text-[#F31260]"
                          : "text-[#17C964]"
                      }`}
                    >
                      {transfer.direction === "sent" ? "-" : "+"}
                      {formatCurrency(transfer.amount)}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-[#6A6A6A]">
                      <span>{transfer.bank}</span>
                      <span>•</span>
                      <span>{new Date(transfer.date).toLocaleDateString()}</span>
                    </div>
                    {transfer.purpose && (
                      <p className="text-sm text-[#6A6A6A] mt-1">
                        <span className="font-medium">Purpose:</span>{" "}
                        {transfer.purpose}
                      </p>
                    )}
                    {transfer.notes && (
                      <p className="text-sm text-[#6A6A6A] mt-1">
                        {transfer.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(transfer)}
                      className="p-2 text-[#1E9F7C] hover:bg-[#F2FBF9] rounded-md transition-colors"
                      title="Edit"
                    >
                      <FiEdit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(transfer.id)}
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
        title="Delete Transfer Entry"
        message="Are you sure you want to delete this transfer entry? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

export default TransfersPage;
