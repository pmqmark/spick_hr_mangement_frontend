import React, { useState } from "react";
import {
  CalendarDays,
  Clock3,
  User,
  FileText,
  CheckCircle2,
  XCircle,
  X,
} from "lucide-react";

function RegularizationDetail({
  request,
  onClose,
  onApprove,
  onReject,
}) {
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectReason, setShowRejectReason] = useState(false);

  if (!request) return null;

  const handleReject = () => {
    if (!showRejectReason) {
      setShowRejectReason(true);
      return;
    }

    onReject?.(request, rejectReason);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">

          <div>
            <h2 className="text-lg font-semibold text-[#111111]">
              Regularization Request
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Review employee attendance correction request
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
        <div className="max-h-[70vh] overflow-y-auto p-5">

          {/* Employee Information */}
          <div className="mb-5 rounded-xl bg-gray-50 p-4">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF1F3] text-[#C51F32]">
                <User size={20} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111111]">
                  {request.employee}
                </h3>

                <p className="mt-0.5 text-xs text-gray-500">
                  {request.code}
                </p>
              </div>

            </div>

          </div>

          {/* Attendance Comparison */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* Current */}
            <div className="rounded-xl border border-gray-200 p-4">

              <div className="flex items-center gap-2 text-gray-500">
                <Clock3 size={17} />

                <span className="text-xs font-medium uppercase tracking-wide">
                  Current Attendance
                </span>
              </div>

              <p className="mt-2 text-lg font-semibold text-[#111111]">
                {request.currentAttendance}
              </p>

            </div>

            {/* Requested */}
            <div className="rounded-xl border border-[#C51F32]/20 bg-[#FDF1F3] p-4">

              <div className="flex items-center gap-2 text-[#C51F32]">
                <CheckCircle2 size={17} />

                <span className="text-xs font-medium uppercase tracking-wide">
                  Requested Attendance
                </span>
              </div>

              <p className="mt-2 text-lg font-semibold text-[#111111]">
                {request.requestedAttendance}
              </p>

            </div>

          </div>

          {/* Date */}
          <div className="mt-4 rounded-xl border border-gray-200 p-4">

            <div className="flex items-center gap-2 text-gray-500">
              <CalendarDays size={17} />

              <span className="text-xs font-medium uppercase tracking-wide">
                Attendance Date
              </span>
            </div>

            <p className="mt-2 text-sm font-semibold text-[#111111]">
              {request.date}
            </p>

          </div>

          {/* Reason */}
          <div className="mt-4 rounded-xl border border-gray-200 p-4">

            <div className="flex items-center gap-2 text-gray-500">
              <FileText size={17} />

              <span className="text-xs font-medium uppercase tracking-wide">
                Employee Reason
              </span>
            </div>

            <p className="mt-2 text-sm leading-6 text-gray-700">
              {request.reason}
            </p>

          </div>

          {/* Reject Reason */}
          {showRejectReason && (
            <div className="mt-4">

              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Rejection Reason
              </label>

              <textarea
                rows={3}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Enter reason for rejecting this request..."
                className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
              />

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-2 border-t border-gray-200 px-5 py-4 sm:flex-row sm:justify-end">

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleReject}
            disabled={showRejectReason && !rejectReason.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <XCircle size={17} />

            {showRejectReason ? "Confirm Reject" : "Reject"}
          </button>

          {!showRejectReason && (
            <button
              type="button"
              onClick={() => onApprove?.(request)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#A9182A]"
            >
              <CheckCircle2 size={17} />
              Approve
            </button>
          )}

        </div>

      </div>

    </div>
  );
}

export default RegularizationDetail;