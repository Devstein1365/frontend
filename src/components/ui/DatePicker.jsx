import React, { useState, useRef, useEffect } from "react";
import { FiCalendar, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const DatePicker = ({
  value,
  onChange,
  name,
  placeholder = "Select date",
  required = false,
  className = "",
  disabled = false,
  maxDate = new Date().toISOString().split("T")[0], // Default to today
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const pickerRef = useRef(null);

  // Parse the value to a Date object
  const selectedDate = value ? new Date(value + "T00:00:00") : null;

  // Format display date
  const formatDisplayDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString + "T00:00:00");
    const options = { day: "numeric", month: "short", year: "numeric" };
    return date.toLocaleDateString("en-GB", options);
  };

  // Get days in month
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  // Check if date is selectable (not in future)
  const isDateSelectable = (date) => {
    const max = new Date(maxDate + "T00:00:00");
    return date <= max;
  };

  // Check if date is selected
  const isDateSelected = (date) => {
    if (!selectedDate) return false;
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    );
  };

  // Check if date is today
  const isToday = (date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  // Handle date selection
  const handleDateSelect = (date) => {
    if (!isDateSelectable(date)) return;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const dateString = `${year}-${month}-${day}`;

    const syntheticEvent = {
      target: {
        name: name,
        value: dateString,
      },
    };
    onChange(syntheticEvent);
    setIsOpen(false);
  };

  // Navigate months
  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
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

  // Render calendar
  const renderCalendar = () => {
    const { daysInMonth, startingDayOfWeek, year, month } =
      getDaysInMonth(currentMonth);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="h-10 w-10"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const selectable = isDateSelectable(date);
      const selected = isDateSelected(date);
      const today = isToday(date);

      days.push(
        <button
          key={day}
          type="button"
          onClick={() => handleDateSelect(date)}
          disabled={!selectable}
          className={`h-10 w-10 rounded-lg text-sm font-medium transition-colors ${
            selected
              ? "bg-[#1E9F7C] text-white"
              : today
              ? "border-2 border-[#1E9F7C] text-[#1E9F7C]"
              : selectable
              ? "text-[#222E2A] hover:bg-[#F2FBF9]"
              : "text-[#D9E8E4] cursor-not-allowed"
          }`}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // Check if we can navigate forward (not beyond current month)
  const canNavigateForward = () => {
    const nextMonth = new Date(currentMonth);
    nextMonth.setMonth(currentMonth.getMonth() + 1);
    nextMonth.setDate(1);
    const maxDateObj = new Date(maxDate + "T00:00:00");
    return nextMonth <= maxDateObj;
  };

  return (
    <div ref={pickerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`w-full border border-[#D9E8E4] rounded-md px-3 py-2 bg-white text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-[#14C9A6] ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        <span className={value ? "text-[#222E2A]" : "text-[#6A6A6A]"}>
          {value ? formatDisplayDate(value) : placeholder}
        </span>
        <FiCalendar className="text-[#6A6A6A]" size={18} />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 bg-white rounded-lg shadow-lg border border-[#D9E8E4] p-4 w-80">
          {/* Month navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => navigateMonth(-1)}
              className="p-2 hover:bg-[#F2FBF9] rounded-lg transition-colors"
            >
              <FiChevronLeft className="text-[#1E9F7C]" size={20} />
            </button>
            <h3 className="text-base font-semibold text-[#163C30]">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h3>
            <button
              type="button"
              onClick={() => navigateMonth(1)}
              disabled={!canNavigateForward()}
              className={`p-2 rounded-lg transition-colors ${
                canNavigateForward()
                  ? "hover:bg-[#F2FBF9]"
                  : "opacity-30 cursor-not-allowed"
              }`}
            >
              <FiChevronRight className="text-[#1E9F7C]" size={20} />
            </button>
          </div>

          {/* Day names */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
              <div
                key={day}
                className="h-10 w-10 flex items-center justify-center text-xs font-semibold text-[#6A6A6A]"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar days */}
          <div className="grid grid-cols-7 gap-1">{renderCalendar()}</div>

          {/* Today button */}
          <div className="mt-4 pt-3 border-t border-[#D9E8E4]">
            <button
              type="button"
              onClick={() => {
                const today = new Date();
                handleDateSelect(today);
              }}
              className="w-full py-2 text-sm font-medium text-[#1E9F7C] hover:bg-[#F2FBF9] rounded-md transition-colors"
            >
              Today
            </button>
          </div>
        </div>
      )}

      {/* Hidden input for form submission */}
      <input type="hidden" name={name} value={value} required={required} />
    </div>
  );
};

export default DatePicker;
