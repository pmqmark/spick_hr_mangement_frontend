import React from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import GeoFenceConfiguration from "../components/Attendance/GeoFenceConfiguration";

function GeoFence() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Geo-Fencing"
        description="Configure attendance locations and GPS validation"
      />

      <GeoFenceConfiguration />
    </DashboardLayout>
  );
}

export default GeoFence;