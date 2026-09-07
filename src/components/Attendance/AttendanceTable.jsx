import React, { useMemo, useState } from "react";
import { Eye, MapPin } from "lucide-react";
import AttendanceDetail from "./AttendanceDetail";
import { formatDateForApi } from "../Hooks/hooks";

/*
|--------------------------------------------------------------------------
| Dummy Attendance Data
|--------------------------------------------------------------------------
| In the future this data will come from the API.
|
| Date format: YYYY-MM-DD
|--------------------------------------------------------------------------
*/

const attendanceData = [
  // TODAY - 7 Sep 2026
  {
    id: 1,
    employee: "Arun Kumar",
    code: "KOC-SEC-26-001",
    location: "Kochi Venue",
    date: "2026-09-07",
    checkIn: "08:58 AM",
    checkOut: "—",
    status: "Present",
  },
  {
    id: 2,
    employee: "Rahul Thomas",
    code: "KOC-SEC-26-002",
    location: "Kochi Venue",
    date: "2026-09-07",
    checkIn: "09:18 AM",
    checkOut: "—",
    status: "Late",
  },
  {
    id: 3,
    employee: "Vishnu Raj",
    code: "KOC-SEC-26-003",
    location: "Trivandrum Venue",
    date: "2026-09-07",
    checkIn: "—",
    checkOut: "—",
    status: "Absent",
  },
  {
    id: 4,
    employee: "Nikhil Joseph",
    code: "KOC-SEC-26-004",
    location: "Kochi Venue",
    date: "2026-09-07",
    checkIn: "09:05 AM",
    checkOut: "—",
    status: "Half Day",
  },
  {
    id: 5,
    employee: "Sanjay Mohan",
    code: "KOC-SEC-26-005",
    location: "Calicut Venue",
    date: "2026-09-07",
    checkIn: "—",
    checkOut: "—",
    status: "Weekly Off",
  },

  // PREVIOUS DATE - 28 Aug 2026
  {
    id: 6,
    employee: "Arun Kumar",
    code: "KOC-SEC-26-001",
    location: "Kochi Venue",
    date: "2026-08-28",
    checkIn: "08:58 AM",
    checkOut: "06:02 PM",
    status: "Present",
  },
  {
    id: 7,
    employee: "Rahul Thomas",
    code: "KOC-SEC-26-002",
    location: "Kochi Venue",
    date: "2026-08-28",
    checkIn: "09:18 AM",
    checkOut: "06:05 PM",
    status: "Late",
  },
  {
    id: 8,
    employee: "Vishnu Raj",
    code: "KOC-SEC-26-003",
    location: "Trivandrum Venue",
    date: "2026-08-28",
    checkIn: "—",
    checkOut: "—",
    status: "Absent",
  },
  {
    id: 9,
    employee: "Nikhil Joseph",
    code: "KOC-SEC-26-004",
    location: "Kochi Venue",
    date: "2026-08-28",
    checkIn: "09:05 AM",
    checkOut: "01:15 PM",
    status: "Half Day",
  },
  {
    id: 10,
    employee: "Sanjay Mohan",
    code: "KOC-SEC-26-005",
    location: "Calicut Venue",
    date: "2026-08-28",
    checkIn: "—",
    checkOut: "—",
    status: "Weekly Off",
  },
];

const statusStyles = {
  Present: "bg-green-50 text-green-700",
  Absent: "bg-red-50 text-red-700",
  Late: "bg-orange-50 text-orange-700",
  "Half Day": "bg-yellow-50 text-yellow-700",
  "Weekly Off": "bg-gray-100 text-gray-600",
};

function formatDisplayDate(date) {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function isToday(date) {
  const today = new Date();

  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

function AttendanceTable({ selectedDate }) {
  const [selectedAttendance, setSelectedAttendance] = useState(null);

  /*
  |--------------------------------------------------------------------------
  | Filter attendance based on selected date
  |--------------------------------------------------------------------------
  */

  const filteredAttendance = useMemo(() => {
    if (!selectedDate) {
      return [];
    }

    const dateToFilter = formatDateForApi(selectedDate);

    return attendanceData.filter(
      (employee) => employee.date === dateToFilter
    );
  }, [selectedDate]);

  const displayDate = selectedDate
    ? formatDisplayDate(selectedDate)
    : "";

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-1 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#111111]">
            Attendance Records
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            {selectedDate && isToday(selectedDate)
              ? "Today's employee attendance"
              : `Employee attendance for ${displayDate}`}
          </p>
        </div>

        <span className="text-sm text-gray-500">
          {filteredAttendance.length} Records
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Employee
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Location
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Date
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Check In
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Check Out
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Status
              </th>

              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {filteredAttendance.length > 0 ? (
              filteredAttendance.map((employee) => (
                <tr
                  key={employee.id}
                  className="transition hover:bg-gray-50"
                >
                  {/* Employee */}
                  <td className="px-5 py-4">
                    <div>
                      <p className="text-sm font-medium text-[#111111]">
                        {employee.employee}
                      </p>

                      <p className="mt-0.5 text-xs text-gray-500">
                        {employee.code}
                      </p>
                    </div>
                  </td>

                  {/* Location */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={16} className="text-[#C51F32]" />
                      {employee.location}
                    </div>
                  </td>

                  {/* Date */}
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {formatDisplayDate(
                      new Date(`${employee.date}T00:00:00`)
                    )}
                  </td>

                  {/* Check In */}
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {employee.checkIn}
                  </td>

                  {/* Check Out */}
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {employee.checkOut}
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[employee.status]
                      }`}
                    >
                      {employee.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedAttendance(employee)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-[#C51F32] hover:bg-[#FDF1F3] hover:text-[#C51F32]"
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="px-5 py-12 text-center text-sm text-gray-500"
                >
                  No attendance records found for {displayDate}.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-gray-200 px-5 py-3">
        <p className="text-xs text-gray-500">
          Showing {filteredAttendance.length} of{" "}
          {filteredAttendance.length} records
        </p>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-400"
            disabled
          >
            Previous
          </button>

          <button
            type="button"
            className="rounded-lg bg-[#C51F32] px-3 py-1.5 text-xs font-medium text-white"
          >
            1
          </button>

          <button
            type="button"
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-600 hover:border-[#C51F32] hover:text-[#C51F32]"
          >
            Next
          </button>
        </div>
      </div>

      {/* Attendance Detail Modal */}
      {selectedAttendance && (
        <AttendanceDetail
          attendance={selectedAttendance}
          onClose={() => setSelectedAttendance(null)}
        />
      )}
    </div>
  );
}

export default AttendanceTable;