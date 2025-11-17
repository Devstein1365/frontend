import React, { useState, useRef, useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";

const Select = ({
  value,
  onChange,
  options = [],
  placeholder = "Select...",
  name,
  required = false,
  className = "",
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  // Find the label for the current value
  const selectedOption = options.find((opt) =>
    typeof opt === "string" ? opt === value : opt.value === value
  );
  const selectedLabel = selectedOption
    ? typeof selectedOption === "string"
      ? selectedOption
      : selectedOption.label
    : "";

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (option) => {
    const newValue = typeof option === "string" ? option : option.value;

    // Create a synthetic event object
    const syntheticEvent = {
      target: {
        name: name,
        value: newValue,
      },
    };

    onChange(syntheticEvent);
    setIsOpen(false);
  };

  return (
    <div ref={selectRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`w-full border border-[#D9E8E4] rounded-md px-3 py-2 bg-white text-[#222E2A] text-left focus:outline-none focus:ring-2 focus:ring-[#14C9A6] flex items-center justify-between ${
          disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
        }`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={selectedLabel ? "" : "text-[#6A6A6A]"}>
          {selectedLabel || placeholder}
        </span>
        <FiChevronDown
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
          size={18}
        />
      </button>

      {/* Hidden input for form validation */}
      <input type="hidden" name={name} value={value} required={required} />

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-[#D9E8E4] rounded-md shadow-lg max-h-60 overflow-y-auto">
          {options.length === 0 ? (
            <div className="px-3 py-2 text-sm text-[#6A6A6A]">
              No options available
            </div>
          ) : (
            options.map((option, index) => {
              const optionValue =
                typeof option === "string" ? option : option.value;
              const optionLabel =
                typeof option === "string" ? option : option.label;
              const isSelected = optionValue === value;

              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleSelect(option)}
                  className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                    isSelected
                      ? "bg-[#F2FBF9] text-[#1E9F7C] font-medium"
                      : "text-[#222E2A] hover:bg-[#F4F8F7]"
                  }`}
                  role="option"
                  aria-selected={isSelected}
                >
                  {optionLabel}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default Select;
