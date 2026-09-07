import React, { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import AttendanceStats from "../components/Attendance/AttendanceStats";
import AttendanceFilters from "../components/Attendance/AttendanceFilters";
import AttendanceTable from "../components/Attendance/AttendanceTable";
import ManualAttendance from "../components/Attendance/ManualAttendance";

function Attendance() {
  const [manualAttendanceOpen, setManualAttendanceOpen] = useState(false);

  // Default date = today
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <DashboardLayout>
      <PageHeader
        title="Attendance"
        description="Monitor and manage employee attendance"
      />

      <div className="space-y-6">
        {/* Manual Attendance Button */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setManualAttendanceOpen(true)}
            className="rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#A91829]"
          >
            + Manual Attendance
          </button>
        </div>

        <AttendanceStats selectedDate={selectedDate} />

        <AttendanceFilters
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
        />

        <AttendanceTable selectedDate={selectedDate} />
      </div>

      {/* Manual Attendance Modal */}
      <ManualAttendance
        isOpen={manualAttendanceOpen}
        onClose={() => setManualAttendanceOpen(false)}
      />
    </DashboardLayout>
  );
}

export default Attendance;