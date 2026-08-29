import React from "react";
import {
  MapPin,
  CalendarDays,
  Clock3,
  Navigation,
  CircleCheck,
  X,
} from "lucide-react";

function AttendanceDetail({ attendance, onClose }) {
  if (!attendance) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      {/* Modal */}
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-[#111111]">
              Attendance Details
            </h2>

            <p className="mt-0.5 text-xs text-gray-500">
              Detailed attendance and GPS information
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#C51F32]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">

          {/* Employee */}
          <div className="mb-5 rounded-xl bg-gray-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Employee
            </p>

            <div className="mt-2 flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#111111]">
                  {attendance.employee}
                </h3>

                <p className="mt-0.5 text-sm text-gray-500">
                  {attendance.code}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  attendance.status === "Present"
                    ? "bg-green-50 text-green-700"
                    : attendance.status === "Late"
                    ? "bg-orange-50 text-orange-700"
                    : attendance.status === "Absent"
                    ? "bg-red-50 text-red-700"
                    : attendance.status === "Half Day"
                    ? "bg-yellow-50 text-yellow-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {attendance.status}
              </span>
            </div>
          </div>

          {/* Attendance Information */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* Date */}
            <div className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-2 text-gray-500">
                <CalendarDays size={18} />

                <span className="text-xs font-medium uppercase tracking-wide">
                  Date
                </span>
              </div>

              <p className="mt-2 text-sm font-semibold text-[#111111]">
                {attendance.date}
              </p>
            </div>

            {/* Location */}
            <div className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-2 text-gray-500">
                <MapPin size={18} />

                <span className="text-xs font-medium uppercase tracking-wide">
                  Location
                </span>
              </div>

              <p className="mt-2 text-sm font-semibold text-[#111111]">
                {attendance.location}
              </p>
            </div>

            {/* Check In */}
            <div className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-2 text-gray-500">
                <Clock3 size={18} />

                <span className="text-xs font-medium uppercase tracking-wide">
                  Check In
                </span>
              </div>

              <p className="mt-2 text-sm font-semibold text-[#111111]">
                {attendance.checkIn}
              </p>
            </div>

            {/* Check Out */}
            <div className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-2 text-gray-500">
                <Clock3 size={18} />

                <span className="text-xs font-medium uppercase tracking-wide">
                  Check Out
                </span>
              </div>

              <p className="mt-2 text-sm font-semibold text-[#111111]">
                {attendance.checkOut}
              </p>
            </div>

          </div>

          {/* GPS Information */}
          <div className="mt-5 rounded-xl border border-gray-200">

            <div className="border-b border-gray-200 px-4 py-3">
              <h3 className="text-sm font-semibold text-[#111111]">
                GPS Verification
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2">

              {/* Coordinates */}
              <div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Navigation size={17} />

                  <span className="text-xs font-medium">
                    GPS Coordinates
                  </span>
                </div>

                <p className="mt-1 text-sm font-medium text-[#111111]">
                  {attendance.coordinates || "9.9312, 76.2673"}
                </p>
              </div>

              {/* Distance */}
              <div>
                <div className="flex items-center gap-2 text-gray-500">
                  <MapPin size={17} />

                  <span className="text-xs font-medium">
                    Distance from Location
                  </span>
                </div>

                <p className="mt-1 text-sm font-medium text-[#111111]">
                  {attendance.distance || "42 meters"}
                </p>
              </div>

              {/* Geo-Fence */}
              <div className="sm:col-span-2">
                <div className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2.5 text-green-700">
                  <CircleCheck size={18} />

                  <div>
                    <p className="text-sm font-semibold">
                      Geo-Fence Verified
                    </p>

                    <p className="text-xs">
                      Employee was within the allowed attendance radius.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-gray-200 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#A9182A]"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

export default AttendanceDetail;