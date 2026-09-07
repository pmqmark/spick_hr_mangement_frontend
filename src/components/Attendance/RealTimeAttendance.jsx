import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import {
  Search,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Users,
  RefreshCw,
  Navigation,
  CalendarOff,
} from "lucide-react";
import RealTimeAttendanceDetail from "./RealTimeAttendanceDetail";
import LiveAttendanceMap from "./LiveAttendanceMap";


const initialEmployees = [
  {
    id: 1,
    name: "Arun Kumar",
    employeeCode: "KOC-SEC-26-001",
    branch: "Kochi",
    location: "Lulu Mall",
    latitude: 10.0255,
    longitude: 76.3078,
    checkIn: "08:42 AM",
    status: "Present",
  },
  {
    id: 2,
    name: "Rahul Thomas",
    employeeCode: "KOC-SEC-26-002",
    branch: "Kochi",
    location: "Marine Drive",
    latitude: 9.9819,
    longitude: 76.276,
    checkIn: "08:55 AM",
    status: "Present",
  },
  {
    id: 3,
    name: "Vishnu Raj",
    employeeCode: "KOC-SEC-26-003",
    branch: "Ernakulam",
    location: "MG Road",
    latitude: 9.9693,
    longitude: 76.29,
    checkIn: "09:18 AM",
    status: "Late",
  },
  {
    id: 4,
    name: "Akhil Thomas",
    employeeCode: "KOC-SEC-26-004",
    branch: "Kochi",
    location: "Edappally",
    latitude: 10.0265,
    longitude: 76.3132,
    checkIn: "—",
    status: "Absent",
  },
  {
    id: 5,
    name: "Nithin P",
    employeeCode: "KOC-SEC-26-005",
    branch: "Aluva",
    location: "Aluva Metro",
    latitude: 10.1088,
    longitude: 76.3528,
    checkIn: "08:38 AM",
    status: "Weekly Off",
  },
  {
    id: 6,
    name: "Sanjay Mohan",
    employeeCode: "KOC-SEC-26-006",
    branch: "Kochi",
    location: "Vyttila",
    latitude: 9.968,
    longitude: 76.3185,
    checkIn: "08:47 AM",
    status: "Half Day",
  },
];

const statusStyles = {
  Present: "bg-green-50 text-green-700 border-green-200",
  Late: "bg-orange-50 text-orange-700 border-orange-200",
  Absent: "bg-red-50 text-red-700 border-red-200",
  "Half Day": "bg-yellow-50 text-yellow-700 border-yellow-200",
  "Weekly Off": "bg-gray-100 text-gray-600 border-gray-200",
};

function AnimatedNumber({ value, duration = 800, trigger }) {
  const [displayValue, setDisplayValue] = useState(0);
  const previousValue = useRef(0);

  useEffect(() => {
    const startValue = previousValue.current;
    const endValue = Number(value);
    if (startValue === endValue) {
      setDisplayValue(endValue);
      return;
    }
    let animationFrame;
    const startTime = performance.now();
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3); // ease-out
      const currentValue = Math.round(
        startValue + (endValue - startValue) * easedProgress,
      );
      setDisplayValue(currentValue);
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setDisplayValue(endValue);
        previousValue.current = endValue;
      }
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, trigger, duration]);

  return <>{displayValue}</>;
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000;

  const toRadians = (degrees) => (degrees * Math.PI) / 180;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

const workLocations = {
  "Lulu Mall": {
    latitude: 10.0276,
    longitude: 76.3083,
    allowedRadius: 100,
  },

  "Marine Drive": {
    latitude: 9.9816,
    longitude: 76.2755,
    allowedRadius: 100,
  },

  "MG Road": {
    latitude: 9.9689,
    longitude: 76.2896,
    allowedRadius: 100,
  },

  Edappally: {
    latitude: 10.0261,
    longitude: 76.3129,
    allowedRadius: 100,
  },

  "Aluva Metro": {
    latitude: 10.1076,
    longitude: 76.3516,
    allowedRadius: 100,
  },

  Vyttila: {
    latitude: 9.9675,
    longitude: 76.3181,
    allowedRadius: 100,
  },

  "Fort Kochi": {
    latitude: 9.9654,
    longitude: 76.2421,
    allowedRadius: 100,
  },
};
const getGpsInfo = (employee) => {
  const location = workLocations[employee.location];

  if (!location || employee.latitude == null || employee.longitude == null) {
    return {
      gps: "No Location",
      distance: null,
    };
  }

  const distance = calculateDistance(
    employee.latitude,
    employee.longitude,
    location.latitude,
    location.longitude,
  );

  return {
    gps:
      distance <= location.allowedRadius
        ? "Inside Geofence"
        : "Outside Geofence",
    distance,
  };
};

const createEmployeeIcon = (status) => {
  const statusColors = {
    Present: "#22c55e",
    Late: "#f97316",
    Absent: "#ef4444",
    "Half Day": "#eab308",
    "Weekly Off": "#6b7280",
  };

  const color = statusColors[status] || "#C51F32";

  return L.divIcon({
    className: "employee-marker",
    html: `
      <div
        style="
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: ${color};
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
        "
      >
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="12"
            cy="7"
            r="4"
            fill="white"
          />
          <path
            d="M4 21C4 16.58 7.58 13 12 13C16.42 13 20 16.58 20 21"
            fill="white"
          />
        </svg>
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
    popupAnchor: [0, -19],
  });
};

const createWorkLocationIcon = () => {
  return L.divIcon({
    className: "work-location-marker",
    html: `
      <div
        style="
          width: 36px;
          height: 36px;
          border-radius: 50% 50% 50% 0;
          background: #C51F32;
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          transform: rotate(-45deg);
          display: flex;
          align-items: center;
          justify-content: center;
        "
      >
        <div
          style="
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: white;
          "
        ></div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
};
function RealTimeAttendance() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => setLastUpdated(new Date()), 10000);
    return () => clearInterval(interval);
  }, []);

  const refreshData = () => {
    setRefreshing(true);
    setLastUpdated(new Date());
    setRefreshTrigger((current) => current + 1);
    setEmployees((current) => [...current]);
    setTimeout(() => setRefreshing(false), 800);
  };

  const filteredEmployees = employees.filter((employee) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      employee.name.toLowerCase().includes(searchValue) ||
      employee.employeeCode.toLowerCase().includes(searchValue) ||
      employee.location.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "All" || employee.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalEmployees = employees.length;
  const presentCount = employees.filter((e) => e.status === "Present").length;
  const lateCount = employees.filter((e) => e.status === "Late").length;
  const absentCount = employees.filter((e) => e.status === "Absent").length;
  const halfDayCount = employees.filter(
    (employee) => employee.status === "Half Day",
  ).length;
  const weeklyOffCount = employees.filter(
    (employee) => employee.status === "Weekly Off",
  ).length;
  const geoAlertCount = employees.filter((employee) => {
    const gpsInfo = getGpsInfo(employee);
    return gpsInfo.gps === "Outside Geofence";
  }).length;

  const getGpsStyle = (gps) => {
    if (gps === "Inside Geofence") return "text-green-600";
    if (gps === "Outside Geofence") return "text-red-600";
    return "text-gray-400";
  };

  return (
    <div className="space-y-6">
      {/* ================= LIVE CONTROLS ================= */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            LIVE
          </span>

          <span className="flex items-center gap-1.5 text-xs text-gray-500">
            <Clock size={14} />
            Updated {lastUpdated.toLocaleTimeString("en-IN")}
          </span>
        </div>

        <button
          type="button"
          onClick={refreshData}
          disabled={refreshing}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition hover:border-[#C51F32] hover:bg-[#FDF1F3] hover:text-[#C51F32] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* ================= STATISTICS ================= */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7">
        <StatCard
          label="Total Employees"
          value={totalEmployees}
          icon={Users}
          trigger={refreshTrigger}
        />

        <StatCard
          label="Present"
          value={presentCount}
          icon={CheckCircle2}
          valueClass="text-green-600"
          trigger={refreshTrigger}
        />

        <StatCard
          label="Late"
          value={lateCount}
          icon={AlertCircle}
          valueClass="text-orange-600"
          trigger={refreshTrigger}
        />

        <StatCard
          label="Absent"
          value={absentCount}
          icon={XCircle}
          valueClass="text-red-600"
          trigger={refreshTrigger}
        />

        <StatCard
          label="Half Day"
          value={halfDayCount}
          icon={Clock}
          valueClass="text-yellow-600"
          trigger={refreshTrigger}
        />

        <StatCard
          label="Weekly Off"
          value={weeklyOffCount}
          icon={CalendarOff}
          valueClass="text-gray-600"
          trigger={refreshTrigger}
        />

        <StatCard
          label="Geo Alerts"
          value={geoAlertCount}
          icon={Navigation}
          valueClass="text-orange-600"
          trigger={refreshTrigger}
        />
      </div>

      {/* ================= FILTERS ================= */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Search */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#333333]">
              Search Employee
            </label>

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search employee, code or location..."
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#333333]">
              Attendance Status
            </label>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
            >
              <option value="All">All Status</option>
              <option value="Present">Present</option>
              <option value="Late">Late</option>
              <option value="Absent">Absent</option>
              <option value="Half Day">Half Day</option>
              <option value="Weekly Off">Weekly Off</option>
            </select>
          </div>
        </div>
      </div>

      {/* ================= LIVE ATTENDANCE TABLE ================= */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Table Header */}
        <div className="flex flex-col gap-1 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#111111]">
              Live Attendance
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Monitor employee attendance and GPS status
            </p>
          </div>

          <span className="text-sm text-gray-500">
            {filteredEmployees.length} Employees
          </span>
        </div>

        {/* Horizontal Scroll */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Employee
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Branch
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Deployment
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Check In
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Status
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  GPS
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Distance
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredEmployees.map((employee) => {
                const gpsInfo = getGpsInfo(employee);

                return (
                  <tr
                    key={employee.id}
                    onClick={() => setSelectedEmployee(employee)}
                    className="cursor-pointer transition hover:bg-[#FDF1F3]"
                  >
                    {/* Employee */}
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-[#111111]">
                        {employee.name}
                      </p>

                      <p className="mt-0.5 text-xs text-gray-500">
                        {employee.employeeCode}
                      </p>
                    </td>

                    {/* Branch */}
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {employee.branch}
                    </td>

                    {/* Deployment */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin size={16} className="text-[#C51F32]" />

                        {employee.location}
                      </div>
                    </td>

                    {/* Check In */}
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {employee.checkIn}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${
                          statusStyles[employee.status]
                        }`}
                      >
                        {employee.status}
                      </span>
                    </td>

                    {/* GPS */}
                    <td className="px-5 py-4">
                      <div
                        className={`flex items-center gap-2 text-sm font-medium ${getGpsStyle(
                          gpsInfo.gps,
                        )}`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            gpsInfo.gps === "Inside Geofence"
                              ? "bg-green-500"
                              : gpsInfo.gps === "Outside Geofence"
                                ? "bg-red-500"
                                : "bg-gray-300"
                          }`}
                        />

                        {gpsInfo.gps}
                      </div>
                    </td>

                    {/* Distance */}
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {gpsInfo.distance !== null
                        ? `${gpsInfo.distance} m`
                        : "—"}
                    </td>
                  </tr>
                );
              })}

              {/* Empty State */}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-5 py-3">
          <p className="text-xs text-gray-500">
            Showing {filteredEmployees.length} of {totalEmployees} employees
          </p>
        </div>
      </div>
      <LiveAttendanceMap
  employees={employees}
  employeesWithLocation={employees.filter(
    (employee) =>
      employee.latitude != null &&
      employee.longitude != null
  )}
  workLocations={workLocations}
  statusFilter={statusFilter}
  setStatusFilter={setStatusFilter}
  selectedEmployee={selectedEmployee}
  setSelectedEmployee={setSelectedEmployee}
  createWorkLocationIcon={createWorkLocationIcon}
  createEmployeeIcon={createEmployeeIcon}
/>

      {/* ================= EMPLOYEE DETAIL ================= */}
      {selectedEmployee && (
        <RealTimeAttendanceDetail
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  valueClass = "text-[#111111]",
  trigger,
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <h2 className={`mt-2 text-2xl font-bold ${valueClass}`}>
            <AnimatedNumber value={value} trigger={trigger} />
          </h2>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

export default RealTimeAttendance;
