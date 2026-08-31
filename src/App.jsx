import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";

// Branch / Venue Management
import Branches from "./pages/branch-venue/Branches";
import AddBranch from "./pages/branch-venue/AddBranch";
import BranchDetails from "./pages/branch-venue/BranchDetails";
import EditBranch from "./pages/branch-venue/EditBranch";

import Events from "./pages/branch-venue/Events";
import AddEvent from "./pages/branch-venue/AddEvent";
import EventDetails from "./pages/branch-venue/EventDetails";
import EditEvent from "./pages/branch-venue/EditEvent";

// Attendance Management
import AttendanceRegularization from "./pages/AttendanceRegularization";
import GeoFence from "./pages/GeoFence";
import RealTimeAttendance from "./pages/RealTimeAttendance";
import Payroll from "./pages/Payroll";
import PayrollProcess from "./pages/PayrollProcess";
import PNF from "./pages/PNF";
import SalaryDeduction from "./components/Payroll/SalaryDeduction";
import PayrollStatuatory from "./components/Payroll/PayrollStatuatory";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Root */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />

          {/* Main */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/attendance" element={<Attendance />} />

          {/* Branch / Venue Management */}
          <Route path="/branches" element={<Branches />} />
          <Route path="/branches/add" element={<AddBranch />} />
          <Route path="/branches/:id" element={<BranchDetails />} />
          <Route path="/branches/:id/edit" element={<EditBranch />} />

          <Route path="/events" element={<Events />} />
          <Route path="/events/add" element={<AddEvent />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/events/:id/edit" element={<EditEvent />} />

          {/* Attendance Management */}
          <Route
            path="/attendance/regularization"
            element={<AttendanceRegularization />}
          />
          <Route path="/attendance/geofence" element={<GeoFence />} />
          <Route path="/attendance/realtime" element={<RealTimeAttendance />} />

          {/* Payroll */}
          <Route path="/payroll" element={<Payroll />} />
          <Route path="/payroll/processing" element={<PayrollProcess />} />
          <Route path="/payroll/deductions" element={<SalaryDeduction />} />
          <Route path="/payroll/statutory" element={<PayrollStatuatory />} />

          {/* Page Not Found */}
          <Route path="/pnf" element={<PNF />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/pnf" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
