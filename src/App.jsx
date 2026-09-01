import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";

// Employee Management
import Employees from "./pages/employees/Employees";
import AddEmployee from "./pages/employees/AddEmployee";
import EmployeeDetails from "./pages/employees/EmployeeDetails";
import EditEmployee from "./pages/employees/EditEmployee";
import EmployeeDocuments from "./pages/employees/EmployeeDocuments";
import EmployeeWithdrawals from "./pages/employees/EmployeeWithdrawals";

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

// Payroll
import Payroll from "./pages/Payroll";
import PayrollProcess from "./pages/PayrollProcess";
import SalaryDeduction from "./components/Payroll/SalaryDeduction";
import PayrollStatuatory from "./components/Payroll/PayrollStatuatory";

// Uniform & Stock Management
import AddStock from "./pages/uniform-stock/AddStock";
import UniformIssue from "./pages/uniform-stock/UniformIssue";
import StockManagement from "./pages/uniform-stock/StockManagement";
import UniformRecovery from "./pages/uniform-stock/UniformRecovery";
import UniformReturn from "./pages/uniform-stock/UniformReturn";

// Page Not Found
import PNF from "./pages/PNF";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Root */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Attendance */}
          <Route path="/attendance" element={<Attendance />} />

          {/* =================================================
              EMPLOYEE MANAGEMENT
          ================================================= */}

          <Route path="/employees" element={<Employees />} />
          <Route path="/employees/add" element={<AddEmployee />} />
          <Route path="/employees/:id" element={<EmployeeDetails />} />
          <Route path="/employees/:id/edit" element={<EditEmployee />} />
          <Route path="/employees/documents" element={<EmployeeDocuments />} />
          <Route
            path="/employees/withdrawals"
            element={<EmployeeWithdrawals />}
          />

          {/* =================================================
              BRANCH / VENUE MANAGEMENT
          ================================================= */}

          <Route path="/branches" element={<Branches />} />
          <Route path="/branches/add" element={<AddBranch />} />
          <Route path="/branches/:id" element={<BranchDetails />} />
          <Route path="/branches/:id/edit" element={<EditBranch />} />

          {/* Events */}
          <Route path="/events" element={<Events />} />
          <Route path="/events/add" element={<AddEvent />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/events/:id/edit" element={<EditEvent />} />

          {/* =================================================
              ATTENDANCE MANAGEMENT
          ================================================= */}

          <Route
            path="/attendance/regularization"
            element={<AttendanceRegularization />}
          />

          <Route path="/attendance/geofence" element={<GeoFence />} />

          <Route path="/attendance/realtime" element={<RealTimeAttendance />} />

          {/* =================================================
              PAYROLL
          ================================================= */}

          <Route path="/payroll" element={<Payroll />} />

          <Route path="/payroll/processing" element={<PayrollProcess />} />

          <Route path="/payroll/deductions" element={<SalaryDeduction />} />

          <Route path="/payroll/statutory" element={<PayrollStatuatory />} />
          {/* =================================================
              UNIFORM & STOCK MANAGEMENT
            ================================================= */}

          <Route path="/uniform-stock" element={<StockManagement />} />
          <Route path="/uniform-stock/add" element={<AddStock />} />
          <Route path="/uniform-stock/issue" element={<UniformIssue />} />
          <Route path="/uniform-stock/recovery" element={<UniformRecovery />} />
          <Route path="/uniform-stock/return" element={<UniformReturn />} />
          {/* =================================================
              PAGE NOT FOUND
          ================================================= */}

          <Route path="/pnf" element={<PNF />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/pnf" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
