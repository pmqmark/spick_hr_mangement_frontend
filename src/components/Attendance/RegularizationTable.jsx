import React, { useMemo, useState } from "react";
import { Eye, ClipboardCheck } from "lucide-react";
import RegularizationDetail from "./RegularizationDetail";
import AttendanceFilters from "./AttendanceFilters";
import { formatDateForApi } from "../Hooks/hooks";

const regularizationData = [
  {
    id: 1,
    employee: "Arun Kumar",
    code: "KOC-SEC-26-001",
    date: "2026-08-28",
    currentAttendance: "09:45 AM",
    requestedAttendance: "09:00 AM",
    reason: "Forgot to check in",
    status: "Pending",
  },
  {
    id: 2,
    employee: "Rahul Thomas",
    code: "KOC-SEC-26-002",
    date: "2026-08-27",
    currentAttendance: "Absent",
    requestedAttendance: "Present",
    reason: "GPS verification issue",
    status: "Approved",
  },
  {
    id: 3,
    employee: "Nikhil Joseph",
    code: "KOC-SEC-26-004",
    date: "2026-08-26",
    currentAttendance: "10:15 AM",
    requestedAttendance: "09:15 AM",
    reason: "Mobile application issue",
    status: "Rejected",
  },
  {
    id: 4,
    employee: "Sanjay Mohan",
    code: "KOC-SEC-26-005",
    date: "2026-08-25",
    currentAttendance: "—",
    requestedAttendance: "09:00 AM",
    reason: "Attendance not recorded",
    status: "Pending",
  },
];

const statusStyles = {
  Pending: "bg-yellow-50 text-yellow-700",
  Approved: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-700",
};

const formatDisplayDate = (dateString) => {
  const [year, month, day] = dateString.split("-").map(Number);

  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function RegularizationTable({
  selectedDate,
  onDateChange,
}) {
  const [selectedRequest, setSelectedRequest] = useState(null);

  /*
   * Filter regularization requests based on selected date.
   *
   * Example:
   * selectedDate = 2026-08-28
   *
   * Only requests for 2026-08-28 will be displayed.
   */
  const filteredRequests = useMemo(() => {
    if (!selectedDate) {
      return [];
    }

    const selectedDateValue = formatDateForApi(selectedDate);

    return regularizationData.filter(
      (request) => request.date === selectedDateValue
    );
  }, [selectedDate]);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Filters */}
      <AttendanceFilters
        selectedDate={selectedDate}
        onDateChange={onDateChange}
      />

      {/* Header */}
      <div className="flex flex-col gap-1 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardCheck
              size={19}
              className="text-[#C51F32]"
            />

            <h2 className="text-base font-semibold text-[#111111]">
              Attendance Regularization
            </h2>
          </div>

          <p className="mt-1 text-xs text-gray-500">
            Review employee attendance correction requests
          </p>
        </div>

        <span className="text-sm text-gray-500">
          {filteredRequests.length} Requests
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Employee
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Date
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Current Attendance
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Requested Attendance
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Reason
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
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <tr
                  key={request.id}
                  className="transition hover:bg-gray-50"
                >
                  {/* Employee */}
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-[#111111]">
                      {request.employee}
                    </p>

                    <p className="mt-0.5 text-xs text-gray-500">
                      {request.code}
                    </p>
                  </td>

                  {/* Date */}
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {formatDisplayDate(request.date)}
                  </td>

                  {/* Current Attendance */}
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {request.currentAttendance}
                  </td>

                  {/* Requested Attendance */}
                  <td className="px-5 py-4 text-sm font-medium text-[#111111]">
                    {request.requestedAttendance}
                  </td>

                  {/* Reason */}
                  <td className="max-w-[220px] px-5 py-4 text-sm text-gray-600">
                    {request.reason}
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[request.status]
                      }`}
                    >
                      {request.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedRequest(request)
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-[#C51F32] hover:bg-[#FDF1F3] hover:text-[#C51F32]"
                    >
                      <Eye size={15} />

                      {request.status === "Pending"
                        ? "Review"
                        : "View"}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="px-5 py-12 text-center"
                >
                  <ClipboardCheck
                    size={30}
                    className="mx-auto text-gray-300"
                  />

                  <p className="mt-3 text-sm font-medium text-gray-600">
                    No regularization requests
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    No attendance correction requests were found
                    for{" "}
                    {selectedDate
                      ? selectedDate.toLocaleDateString(
                          "en-GB",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "the selected date"}
                    .
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-gray-200 px-5 py-3">
        <p className="text-xs text-gray-500">
          Showing {filteredRequests.length} of{" "}
          {filteredRequests.length} requests
        </p>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-400"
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
            disabled
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-400"
          >
            Next
          </button>
        </div>
      </div>

      {/* Regularization Detail */}
      {selectedRequest && (
        <RegularizationDetail
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          onApprove={(request) => {
            console.log("Approved:", request);
            setSelectedRequest(null);
          }}
          onReject={(request, reason) => {
            console.log("Rejected:", request, reason);
            setSelectedRequest(null);
          }}
        />
      )}
    </div>
  );
}

export default RegularizationTable;