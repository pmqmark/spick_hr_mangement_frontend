import React, { useState } from "react";
import { X, CalendarCheck } from "lucide-react";

const employees = [
  {
    id: 1,
    name: "Arun Kumar",
    code: "KOC-SEC-26-001",
  },
  {
    id: 2,
    name: "Rahul Thomas",
    code: "KOC-SEC-26-002",
  },
  {
    id: 3,
    name: "Vishnu Raj",
    code: "KOC-SEC-26-003",
  },
  {
    id: 4,
    name: "Nikhil Joseph",
    code: "KOC-SEC-26-004",
  },
];

function ManualAttendance({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    employee: "",
    date: "",
    location: "",
    status: "Present",
    checkIn: "",
    checkOut: "",
    reason: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Manual Attendance:", formData);

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3]">
              <CalendarCheck size={19} className="text-[#C51F32]" />
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#111111]">
                Manual Attendance
              </h2>

              <p className="text-xs text-gray-500">
                Manually record employee attendance
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#C51F32]"
          >
            <X size={19} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          {/* Employee */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Employee
            </label>

            <select
              name="employee"
              value={formData.employee}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            >
              <option value="">Select employee</option>

              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name} ({employee.code})
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Date
            </label>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            />
          </div>

          {/* Location / Venue */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Location / Venue
            </label>

            <select
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            >
              <option value="">Select location</option>
              <option value="Kochi Venue">Kochi Venue</option>
              <option value="Trivandrum Venue">Trivandrum Venue</option>
              <option value="Calicut Venue">Calicut Venue</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Attendance Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            >
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Late">Late</option>
              <option value="Half Day">Half Day</option>
              <option value="Weekly Off">Weekly Off</option>
            </select>
          </div>

          {/* Time */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Check In
              </label>

              <input
                type="time"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Check Out
              </label>

              <input
                type="time"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              />
            </div>
          </div>

          {/* Reason */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Reason
            </label>

            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              rows={3}
              placeholder="Enter reason for manual attendance..."
              className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-gray-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#A91829]"
            >
              Submit Attendance
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ManualAttendance;
