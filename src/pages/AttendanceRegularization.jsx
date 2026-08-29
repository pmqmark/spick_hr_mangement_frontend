import React from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import RegularizationTable from "../components/Attendance/RegularizationTable";

function AttendanceRegularization() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Attendance Regularization"
        description="Review and manage employee attendance correction requests"
      />

      <div className="mt-6">
        <RegularizationTable />
      </div>
    </DashboardLayout>
  );
}

export default AttendanceRegularization;