import React from "react";
import {
  MapPin,
  Users,
  AlertCircle,
  XCircle,
  X,
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

// --------------------------------------------------
// Map Statistic Card
// --------------------------------------------------

function MapStat({
  label,
  value,
  icon: Icon,
  valueClass = "text-gray-900",
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-gray-500 sm:text-sm">
            {label}
          </p>

          <p className={`mt-1 text-xl font-bold sm:mt-2 sm:text-2xl ${valueClass}`}>
            {value}
          </p>
        </div>

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32] sm:h-10 sm:w-10">
          <Icon size={18} className="sm:h-5 sm:w-5" />
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------
// Legend Item
// --------------------------------------------------

function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${color}`} />

      <span className="text-[11px] text-gray-600 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

// --------------------------------------------------
// Info Item
// --------------------------------------------------

function InfoItem({ label, value }) {
  return (
    <div className="rounded-lg bg-gray-50 p-3">
      <p className="text-[11px] font-medium text-gray-500 sm:text-xs">
        {label}
      </p>

      <p className="mt-1 break-words text-sm font-medium text-gray-900">
        {value || "—"}
      </p>
    </div>
  );
}

// --------------------------------------------------
// Main Component
// --------------------------------------------------

function LiveAttendanceMap({
  employees = [],
  employeesWithLocation = [],
  workLocations = {},
  statusFilter,
  setStatusFilter,
  selectedEmployee,
  setSelectedEmployee,
  createWorkLocationIcon,
  createEmployeeIcon,
}) {
  const noLocationCount = employees.filter(
    (employee) =>
      employee.latitude == null || employee.longitude == null
  ).length;

  const lateCount = employees.filter(
    (employee) => employee.status === "Late"
  ).length;

  return (
    <div className="space-y-4 sm:space-y-6">

      {/* ==================================================
          HEADER
      ================================================== */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">

          <div className="min-w-0">
            <h2 className="text-base font-semibold text-[#111111] sm:text-lg">
              Live Attendance Map
            </h2>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Monitor employee locations and geofence status
            </p>
          </div>

          {/* Filter */}

          <div className="w-full lg:w-auto">
            <label className="mb-1.5 block text-xs font-medium text-gray-500 lg:hidden">
              Filter Employees
            </label>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10 lg:min-w-[180px]"
            >
              <option value="All">All Employees</option>
              <option value="Present">Present</option>
              <option value="Late">Late</option>
              <option value="Absent">Absent</option>
              <option value="Half Day">Half Day</option>
              <option value="Weekly Off">Weekly Off</option>
            </select>
          </div>
        </div>
      </div>

      {/* ==================================================
          MAP STATS
      ================================================== */}

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">

        <MapStat
          label="Total"
          value={employees.length}
          icon={Users}
        />

        <MapStat
          label="On Map"
          value={employeesWithLocation.length}
          icon={MapPin}
          valueClass="text-green-600"
        />

        <MapStat
          label="Late"
          value={lateCount}
          icon={AlertCircle}
          valueClass="text-orange-600"
        />

        <MapStat
          label="No Location"
          value={noLocationCount}
          icon={XCircle}
          valueClass="text-red-600"
        />

      </div>

      {/* ==================================================
          MAP
      ================================================== */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Map Container */}

        <div className="relative h-[350px] w-full sm:h-[425px] lg:h-[500px]">

          <MapContainer
            center={[10.0, 76.3]}
            zoom={12}
            scrollWheelZoom={true}
            className="h-full w-full"
          >

            {/* OpenStreetMap */}

            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* ==================================================
                WORK LOCATIONS
            ================================================== */}

            {Object.entries(workLocations).map(
              ([name, location]) => (
                <React.Fragment key={name}>

                  {/* Geofence */}

                  <Circle
                    center={[
                      location.latitude,
                      location.longitude,
                    ]}
                    radius={location.allowedRadius}
                    pathOptions={{
                      color: "#C51F32",
                      fillColor: "#C51F32",
                      fillOpacity: 0.08,
                      weight: 1.5,
                    }}
                  />

                  {/* Work Location Marker */}

                  <Marker
                    position={[
                      location.latitude,
                      location.longitude,
                    ]}
                    icon={createWorkLocationIcon()}
                  >

                    <Popup>

                      <div className="min-w-[160px]">

                        <p className="font-semibold text-gray-900">
                          {name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Work Location
                        </p>

                        <p className="mt-2 text-xs text-gray-700">
                          Allowed Radius:{" "}
                          <strong>
                            {location.allowedRadius} m
                          </strong>
                        </p>

                      </div>

                    </Popup>

                  </Marker>

                </React.Fragment>
              )
            )}

            {/* ==================================================
                EMPLOYEE MARKERS
            ================================================== */}

            {employeesWithLocation.map((employee) => (

              <Marker
                key={employee.id}
                position={[
                  employee.latitude,
                  employee.longitude,
                ]}
                icon={createEmployeeIcon(employee.status)}
                eventHandlers={{
                  click: () =>
                    setSelectedEmployee(employee),
                }}
              >

                <Popup>

                  <div className="min-w-[180px] sm:min-w-[190px]">

                    <p className="font-semibold text-gray-900">
                      {employee.name}
                    </p>

                    <p className="text-xs text-gray-500">
                      {employee.employeeCode}
                    </p>

                    <div className="mt-3 space-y-1.5 text-xs text-gray-700">

                      <p>
                        <strong>Status:</strong>{" "}
                        {employee.status}
                      </p>

                      <p>
                        <strong>Location:</strong>{" "}
                        {employee.location}
                      </p>

                      <p>
                        <strong>Check In:</strong>{" "}
                        {employee.checkIn}
                      </p>

                    </div>

                  </div>

                </Popup>

              </Marker>

            ))}

          </MapContainer>

          {/* ==================================================
              MAP LEGEND
          ================================================== */}

          <div className="absolute bottom-3 left-3 z-[1000] rounded-lg border border-gray-200 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:bottom-4 sm:left-4 sm:rounded-xl sm:p-4">

            <p className="mb-2 text-[11px] font-semibold text-gray-700 sm:mb-3 sm:text-xs">
              Attendance Status
            </p>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:block sm:space-y-2">

              <LegendItem
                color="bg-green-500"
                label="Present"
              />

              <LegendItem
                color="bg-orange-500"
                label="Late"
              />

              <LegendItem
                color="bg-yellow-500"
                label="Half Day"
              />

              <LegendItem
                color="bg-gray-500"
                label="Weekly Off"
              />

              <LegendItem
                color="bg-red-500"
                label="Absent / Alert"
              />

            </div>

          </div>

        </div>
      </div>

      {/* ==================================================
          SELECTED EMPLOYEE
      ================================================== */}

      {selectedEmployee && (

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">

          {/* Employee Header */}

          <div className="flex items-start justify-between gap-4">

            <div className="min-w-0">

              <p className="truncate text-base font-semibold text-gray-900 sm:text-lg">
                {selectedEmployee.name}
              </p>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                {selectedEmployee.employeeCode}
              </p>

            </div>

            <button
              type="button"
              onClick={() => setSelectedEmployee(null)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              aria-label="Close employee details"
            >
              <X size={18} />
            </button>

          </div>

          {/* Employee Information */}

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

            <InfoItem
              label="Branch"
              value={selectedEmployee.branch}
            />

            <InfoItem
              label="Deployment"
              value={selectedEmployee.location}
            />

            <InfoItem
              label="Check In"
              value={selectedEmployee.checkIn}
            />

            <InfoItem
              label="Status"
              value={selectedEmployee.status}
            />

          </div>

        </div>

      )}

    </div>
  );
}

export default LiveAttendanceMap;