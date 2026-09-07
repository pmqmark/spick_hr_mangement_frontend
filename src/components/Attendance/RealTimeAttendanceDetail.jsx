import React from "react";
import {
  X,
  User,
  Building2,
  MapPin,
  Clock,
  Navigation,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";

function RealTimeAttendanceDetail({ employee, onClose }) {
  if (!employee) return null;

  const isInsideGeofence = employee.gps === "Inside Geofence";
  const isOutsideGeofence = employee.gps === "Outside Geofence";

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4">

      {/* Modal */}
      <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">

          <div>
            <h2 className="text-sm font-semibold text-[#111111]">
              Attendance Details
            </h2>

            <p className="mt-0.5 text-[11px] text-gray-500">
              Real-time employee attendance information
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
          >
            <X size={17} />
          </button>

        </div>

        {/* Employee Header */}
        <div className="border-b border-gray-200 px-4 py-3">

          <div className="flex items-center justify-between gap-3">

            <div className="flex items-center gap-3">

              {/* Avatar */}
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDF1F3] text-[#C51F32]">
                <User size={17} />
              </div>

              {/* Employee */}
              <div>
                <h3 className="text-sm font-semibold text-[#111111]">
                  {employee.name}
                </h3>

                <p className="mt-0.5 text-[11px] text-gray-500">
                  {employee.employeeCode}
                </p>
              </div>

            </div>

            {/* Status */}
            <span
              className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                employee.status === "Present"
                  ? "border-green-200 bg-green-50 text-green-700"
                  : employee.status === "Late"
                  ? "border-orange-200 bg-orange-50 text-orange-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {employee.status}
            </span>

          </div>

        </div>

        {/* Attendance Information */}
        <div className="px-4 py-3">

          <h3 className="mb-2.5 text-xs font-semibold text-[#111111]">
            Attendance Information
          </h3>

          <div className="grid grid-cols-2 gap-3">

            <DetailItem
              icon={Building2}
              label="Branch"
              value={employee.branch}
            />

            <DetailItem
              icon={MapPin}
              label="Deployment"
              value={employee.location}
            />

            <DetailItem
              icon={Clock}
              label="Check In"
              value={employee.checkIn}
            />

            <DetailItem
              icon={Navigation}
              label="Distance"
              value={employee.distance}
            />

          </div>

        </div>

        {/* GPS Information */}
        <div className="px-4 pb-3">

          <h3 className="mb-2.5 text-xs font-semibold text-[#111111]">
            GPS Verification
          </h3>

          <div
            className={`rounded-lg border p-3 ${
              isInsideGeofence
                ? "border-green-200 bg-green-50"
                : isOutsideGeofence
                ? "border-red-200 bg-red-50"
                : "border-gray-200 bg-gray-50"
            }`}
          >

            <div className="flex items-center gap-2.5">

              {isInsideGeofence ? (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <ShieldCheck size={16} />
                </div>
              ) : isOutsideGeofence ? (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <AlertTriangle size={16} />
                </div>
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                  <Navigation size={16} />
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-gray-800">
                  {employee.gps}
                </p>

                <p className="mt-0.5 text-[11px] text-gray-500">
                  Distance from assigned location:{" "}
                  <span className="font-medium text-gray-700">
                    {employee.distance}
                  </span>
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Location Placeholder */}
        <div className="px-4 pb-4">

          <h3 className="mb-2.5 text-xs font-semibold text-[#111111]">
            Current Location
          </h3>

          <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-100">

            {/* Map Grid */}
            <div className="absolute inset-0 opacity-40">
              <div
                className="h-full w-full"
                style={{
                  backgroundImage:
                    "linear-gradient(#d1d5db 1px, transparent 1px), linear-gradient(90deg, #d1d5db 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
            </div>

            {/* Location Marker */}
            <div className="relative flex flex-col items-center">

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C51F32]/10">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C51F32] text-white shadow-md">
                  <MapPin size={13} />
                </div>
              </div>

              <div className="mt-1.5 rounded-md bg-white px-2.5 py-1.5 text-center shadow-md">
                <p className="text-[11px] font-semibold text-gray-800">
                  {employee.location}
                </p>

                <p className="mt-0.5 text-[10px] text-gray-500">
                  GPS location
                </p>
              </div>

            </div>

            {/* Placeholder Label */}
            <span className="absolute bottom-2 left-2 rounded-md bg-white px-1.5 py-0.5 text-[9px] text-gray-500 shadow-sm">
              Live GPS Map
            </span>

          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-gray-200 bg-gray-50 px-4 py-3">

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#C51F32] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#A91829]"
          >
            Close
          </button>

        </div>

      </div>
    </div>
  );
}

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-2.5">

      <div className="flex items-center gap-1.5 text-gray-400">
        <Icon size={13} />

        <span className="text-[11px] font-medium">
          {label}
        </span>
      </div>

      <p className="mt-1.5 text-xs font-semibold text-gray-800">
        {value}
      </p>

    </div>
  );
}

export default RealTimeAttendanceDetail;