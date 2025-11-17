import React, { useState } from "react";

const CurrencyInput = ({
  value,
  onChange,
  name,
  placeholder = "0.00",
  required = false,
  className = "",
  disabled = false,
  min = 0,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [inputValue, setInputValue] = useState("");

  // Format number with commas and 2 decimal places
  const formatNumber = (num) => {
    if (!num && num !== 0) return "";
    const number = parseFloat(num);
    if (isNaN(number)) return "";
    return number.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Determine what to display
  const displayValue = isFocused
    ? inputValue
    : value !== undefined && value !== null && value !== ""
    ? formatNumber(value)
    : "";

  const handleChange = (e) => {
    const newValue = e.target.value;

    // Remove all non-numeric characters except decimal point
    const cleaned = newValue.replace(/[^\d.]/g, "");

    // Prevent multiple decimal points
    const parts = cleaned.split(".");
    let sanitized = parts[0];
    if (parts.length > 1) {
      // Keep only first decimal point and limit to 2 decimal places
      sanitized = parts[0] + "." + parts[1].slice(0, 2);
    }

    // Format for display while typing (add commas to integer part)
    let formatted = sanitized;
    if (sanitized) {
      const [intPart, decPart] = sanitized.split(".");
      const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      formatted =
        decPart !== undefined ? `${formattedInt}.${decPart}` : formattedInt;
    }

    // Update local display with formatted value
    setInputValue(formatted);

    // Send unformatted value to parent
    const syntheticEvent = {
      target: {
        name: name,
        value: sanitized,
      },
    };
    onChange(syntheticEvent);
  };

  const handleFocus = (e) => {
    setIsFocused(true);
    // Set input value with formatting for editing
    if (value) {
      const [intPart, decPart] = value.toString().split(".");
      const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      const formatted =
        decPart !== undefined ? `${formattedInt}.${decPart}` : formattedInt;
      setInputValue(formatted);
    } else {
      setInputValue("");
    }
    // Select all on focus for easy editing
    setTimeout(() => e.target.select(), 0);
  };

  const handleBlur = () => {
    setIsFocused(false);
    setInputValue("");
  };

  return (
    <div className={`relative ${className}`}>
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6A6A6A] pointer-events-none">
        ₦
      </span>
      <input
        type="text"
        name={name}
        value={displayValue}
        onChange={handleChange}
        onBlur={handleBlur}
        onFocus={handleFocus}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={`w-full border border-[#D9E8E4] rounded-md pl-8 pr-3 py-2 bg-white text-[#222E2A] placeholder-[#6A6A6A] focus:outline-none focus:ring-2 focus:ring-[#14C9A6] ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
      />
      {/* Hidden input for form validation */}
      <input type="hidden" name={`${name}_raw`} value={value} data-min={min} />
    </div>
  );
};

export default CurrencyInput;
