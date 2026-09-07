import React from "react";
import { Search, RotateCcw } from "lucide-react";
import { getToday } from "../Hooks/hooks";

function AttendanceFilters({ selectedDate, onDateChange }) {
  // Convert Date object to YYYY-MM-DD for the date input
  const dateValue = selectedDate
    ? `${selectedDate.getFullYear()}-${String(
        selectedDate.getMonth() + 1,
      ).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`
    : "";

  const handleDateChange = (event) => {
    const value = event.target.value;

    if (!value) return;

    // Create local date to avoid timezone shifting
    const [year, month, day] = value.split("-").map(Number);

    const newDate = new Date(year, month - 1, day);

    onDateChange(newDate);
  };
  const today = getToday();

  const todayValue = `${today.getFullYear()}-${String(
    today.getMonth() + 1,
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  
  const handleReset = () => {
    onDateChange(getToday());
  };

  return (
    <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Employee Search */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#333333]">
            Employee
          </label>

          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search employee..."
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
            />
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#333333]">
            Date
          </label>

          <input
            type="date"
            value={dateValue}
            max={dateValue}
            onChange={handleDateChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
          />
        </div>

        {/* Branch */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#333333]">
            Branch
          </label>

          <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10">
            <option value="">All Branches</option>
            <option value="kochi">Kochi</option>
            <option value="trivandrum">Trivandrum</option>
            <option value="calicut">Calicut</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#333333]">
            Status
          </label>

          <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10">
            <option value="">All Status</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="late">Late</option>
            <option value="half-day">Half Day</option>
            <option value="weekly-off">Weekly Off</option>
          </select>
        </div>
      </div>

      {/* Reset */}
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition hover:border-[#C51F32] hover:bg-[#FDF1F3] hover:text-[#C51F32]"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>
    </div>
  );
}

export default AttendanceFilters;
