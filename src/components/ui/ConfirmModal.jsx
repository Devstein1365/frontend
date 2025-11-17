import React from "react";
import { Modal } from "./";
import { Button } from "./";
import { FiAlertTriangle } from "react-icons/fi";

const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger", // "danger" | "warning" | "info"
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case "danger":
        return {
          iconBg: "bg-[#FFEAEA]",
          iconColor: "text-[#F31260]",
          buttonBg: "bg-[#F31260] hover:bg-[#C10048]",
        };
      case "warning":
        return {
          iconBg: "bg-[#FFF4E6]",
          iconColor: "text-[#F5A524]",
          buttonBg: "bg-[#F5A524] hover:bg-[#D98F1C]",
        };
      case "info":
        return {
          iconBg: "bg-[#E7F9EE]",
          iconColor: "text-[#1E9F7C]",
          buttonBg: "bg-[#1E9F7C] hover:bg-[#177C5C]",
        };
      default:
        return {
          iconBg: "bg-[#FFEAEA]",
          iconColor: "text-[#F31260]",
          buttonBg: "bg-[#F31260] hover:bg-[#C10048]",
        };
    }
  };

  const styles = getVariantStyles();

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      <div className="text-center">
        {/* Icon */}
        <div
          className={`w-16 h-16 ${styles.iconBg} rounded-full flex items-center justify-center mx-auto mb-4`}
        >
          <FiAlertTriangle className={`${styles.iconColor}`} size={32} />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-[#163C30] mb-2">{title}</h3>

        {/* Message */}
        <p className="text-[#6A6A6A] mb-6">{message}</p>

        {/* Buttons */}
        <div className="flex gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="flex-1"
          >
            {cancelText}
          </Button>
          <Button
            type="button"
            onClick={handleConfirm}
            className={`flex-1 ${styles.buttonBg}`}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
