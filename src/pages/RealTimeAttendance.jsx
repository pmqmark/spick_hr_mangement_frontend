import React, { useMemo, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import RealTimeAttendanceComponent from "../components/Attendance/RealTimeAttendance";
import LiveAttendanceMap from "../components/Attendance/LiveAttendanceMap";

function RealTimeAttendance() {
  

  return (
    <DashboardLayout>
      <PageHeader
        title="Real-Time Attendance"
        description="Monitor employee attendance and location in real time"
      />

      <div className="mt-6">
        <RealTimeAttendanceComponent />
      </div>
    </DashboardLayout>
  );
}

export default RealTimeAttendance;