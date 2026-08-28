import React from "react";
import DashboardLayout from "../components/layout/DashboardLayout";

function Dashboard() {
  return (
    <DashboardLayout>

      <div>
        <h1 className="text-2xl font-bold text-[#111111]">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-[#777777]">
          Overview of your HR management system
        </p>
      </div>

    </DashboardLayout>
  );
}

export default Dashboard;