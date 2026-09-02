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

//Reports
// Reports
import Reports from "./pages/reports/Reports";
import EmployeeReports from "./pages/reports/EmployeeReports";
import AttendanceReports from "./pages/reports/AttendanceReports";
import DeploymentReports from "./pages/reports/DeploymentReports";
import PayrollReports from "./pages/reports/PayrollReports";
import StatutoryReports from "./pages/reports/StatutoryReports";
import ClientReports from "./pages/reports/ClientReports";
import UniformReports from "./pages/reports/UniformReports";

// Page Not Found
import PNF from "./pages/PNF";

// Client Management
import ClientPortal from "./pages/ClientPortal";
import ClientEmployees from "./components/client_portal/ClientEmployees";
import ClientAttendance from "./components/client_portal/ClientAttendance";
import ClientApproval from "./components/client_portal/ClientApproval";
import ClientHistory from "./components/client_portal/ClientHistory";
import ScrollToTop from "./components/common/ScrollOnTop";

// RBAC
import ProtectedRoute from "./components/common/ProtectedRoute";
import { ROLES } from "./components/common/Roles";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />

        <Routes>
          {/* Root */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute
                allowedRoles={[
                  ROLES.SUPER_ADMIN,
                  ROLES.BRANCH_MANAGER,
                  ROLES.SUPERVISOR,
                  ROLES.HR_EXECUTIVE,
                  ROLES.PAYROLL_EXECUTIVE,
                  ROLES.STORE_MANAGER,
                  ROLES.CLIENT,
                  ROLES.EMPLOYEE,
                ]}
              >
                <Dashboard />
              </ProtectedRoute>
            }
          />
          {/* Attendance */}
          <Route
            path="/attendance"
            element={
              <ProtectedRoute
                allowedRoles={[
                  ROLES.SUPER_ADMIN,
                  ROLES.BRANCH_MANAGER,
                  ROLES.SUPERVISOR,
                ]}
              >
                <Attendance />
              </ProtectedRoute>
            }
          />
          {/* =================================================
              EMPLOYEE MANAGEMENT
          ================================================= */}
          <Route
            path="/employees"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.HR_EXECUTIVE]}
              >
                <Employees />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employees/add"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.HR_EXECUTIVE]}
              >
                <AddEmployee />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employees/:id"
            element={
              <ProtectedRoute
                allowedRoles={[
                  ROLES.SUPER_ADMIN,
                  ROLES.BRANCH_MANAGER,
                  ROLES.HR_EXECUTIVE,
                ]}
              >
                <EmployeeDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employees/:id/edit"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.HR_EXECUTIVE]}
              >
                <EditEmployee />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employees/documents"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.HR_EXECUTIVE]}
              >
                <EmployeeDocuments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employees/withdrawals"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.HR_EXECUTIVE]}
              >
                <EmployeeWithdrawals />
              </ProtectedRoute>
            }
          />
          {/* =================================================
              BRANCH / VENUE MANAGEMENT
          ================================================= */}
          <Route
            path="/branches"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.BRANCH_MANAGER]}
              >
                <Branches />
              </ProtectedRoute>
            }
          />
          <Route
            path="/branches/add"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.BRANCH_MANAGER]}
              >
                <AddBranch />
              </ProtectedRoute>
            }
          />
          <Route
            path="/branches/:id"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.BRANCH_MANAGER]}
              >
                <BranchDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/branches/:id/edit"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.BRANCH_MANAGER]}
              >
                <EditBranch />
              </ProtectedRoute>
            }
          />
          {/* Events */}
          <Route
            path="/events"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.BRANCH_MANAGER]}
              >
                <Events />
              </ProtectedRoute>
            }
          />
          <Route
            path="/events/add"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.BRANCH_MANAGER]}
              >
                <AddEvent />
              </ProtectedRoute>
            }
          />
          <Route
            path="/events/:id"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.BRANCH_MANAGER]}
              >
                <EventDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/events/:id/edit"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.BRANCH_MANAGER]}
              >
                <EditEvent />
              </ProtectedRoute>
            }
          />
          {/* =================================================
              ATTENDANCE MANAGEMENT
          ================================================= */}
          <Route
            path="/attendance/regularization"
            element={
              <ProtectedRoute
                allowedRoles={[
                  ROLES.SUPER_ADMIN,
                  ROLES.BRANCH_MANAGER,
                  ROLES.SUPERVISOR,
                ]}
              >
                <AttendanceRegularization />
              </ProtectedRoute>
            }
          />
          <Route
            path="/attendance/geofence"
            element={
              <ProtectedRoute
                allowedRoles={[
                  ROLES.SUPER_ADMIN,
                  ROLES.BRANCH_MANAGER,
                  ROLES.SUPERVISOR,
                ]}
              >
                <GeoFence />
              </ProtectedRoute>
            }
          />
          <Route
            path="/attendance/realtime"
            element={
              <ProtectedRoute
                allowedRoles={[
                  ROLES.SUPER_ADMIN,
                  ROLES.BRANCH_MANAGER,
                  ROLES.SUPERVISOR,
                ]}
              >
                <RealTimeAttendance />
              </ProtectedRoute>
            }
          />
          {/* =================================================
              PAYROLL
          ================================================= */}
          <Route
            path="/payroll"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.PAYROLL_EXECUTIVE]}
              >
                <Payroll />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payroll/processing"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.PAYROLL_EXECUTIVE]}
              >
                <PayrollProcess />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payroll/deductions"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.PAYROLL_EXECUTIVE]}
              >
                <SalaryDeduction />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payroll/statutory"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.PAYROLL_EXECUTIVE]}
              >
                <PayrollStatuatory />
              </ProtectedRoute>
            }
          />
          {/* =================================================
              UNIFORM & STOCK MANAGEMENT
          ================================================= */}
          <Route
            path="/uniform-stock"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.STORE_MANAGER]}
              >
                <StockManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/uniform-stock/add"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.STORE_MANAGER]}
              >
                <AddStock />
              </ProtectedRoute>
            }
          />
          <Route
            path="/uniform-stock/issue"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.STORE_MANAGER]}
              >
                <UniformIssue />
              </ProtectedRoute>
            }
          />
          <Route
            path="/uniform-stock/recovery"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.STORE_MANAGER]}
              >
                <UniformRecovery />
              </ProtectedRoute>
            }
          />
          <Route
            path="/uniform-stock/return"
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.SUPER_ADMIN, ROLES.STORE_MANAGER]}
              >
                <UniformReturn />
              </ProtectedRoute>
            }
          />
          {/* =================================================
              CLIENT PORTAL
          ================================================= */}
          <Route
            path="/client"
            element={
              <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN, ROLES.CLIENT]}>
                <ClientPortal />
              </ProtectedRoute>
            }
          />
          <Route
            path="/client/employees"
            element={
              <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN, ROLES.CLIENT]}>
                <ClientEmployees />
              </ProtectedRoute>
            }
          />
          <Route
            path="/client/attendance"
            element={
              <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN, ROLES.CLIENT]}>
                <ClientAttendance />
              </ProtectedRoute>
            }
          />
          <Route
            path="/client/approval"
            element={
              <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN, ROLES.CLIENT]}>
                <ClientApproval />
              </ProtectedRoute>
            }
          />
          <Route
            path="/client/history"
            element={
              <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN, ROLES.CLIENT]}>
                <ClientHistory />
              </ProtectedRoute>
            }
          />
          {/* Reports & Analytics */}
          <Route
            path="/reports"
            element={
              <ProtectedRoute
                allowedRoles={[
                  ROLES.SUPER_ADMIN,
                  ROLES.BRANCH_MANAGER,
                  ROLES.SUPERVISOR,
                  ROLES.HR_EXECUTIVE,
                  ROLES.PAYROLL_EXECUTIVE,
                  ROLES.STORE_MANAGER,
                  ROLES.CLIENT,
                ]}
              >
                <Reports />
              </ProtectedRoute>
            }
          />
        
          <Route
            path="/reports/employees"
            element={
              <ProtectedRoute
                allowedRoles={[
                  ROLES.SUPER_ADMIN,
                  ROLES.BRANCH_MANAGER,
                  ROLES.HR_EXECUTIVE,
                ]}
              >
                <EmployeeReports />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports/attendance"
            element={
              <ProtectedRoute
                allowedRoles={[
                  ROLES.SUPER_ADMIN,
                  ROLES.BRANCH_MANAGER,
                  ROLES.SUPERVISOR,
                  ROLES.CLIENT,
                ]}
              >
                <AttendanceReports />
              </ProtectedRoute>
            }
          />{" "}
          <Route
            path="/reports/employees"
            element={
              <ProtectedRoute
                allowedRoles={[
                  ROLES.SUPER_ADMIN,
                  ROLES.BRANCH_MANAGER,
                  ROLES.HR_EXECUTIVE,
                ]}
              >
                <EmployeeReports />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports/deployment"
            element={
              <ProtectedRoute
                allowedRoles={[
                  ROLES.SUPER_ADMIN,
                  ROLES.BRANCH_MANAGER,
                  ROLES.SUPERVISOR,
                  ROLES.CLIENT,
                ]}
              >
                <DeploymentReports />
              </ProtectedRoute>
            }
          />
          <Route
  path="/reports/payroll"
  element={
    <ProtectedRoute
      allowedRoles={[
        ROLES.SUPER_ADMIN,
        ROLES.PAYROLL_EXECUTIVE,
      ]}
    >
      <PayrollReports />
    </ProtectedRoute>
  }
/>
<Route
  path="/reports/statutory"
  element={
    <ProtectedRoute
      allowedRoles={[
        ROLES.SUPER_ADMIN,
        ROLES.PAYROLL_EXECUTIVE,
      ]}
    >
      <StatutoryReports />
    </ProtectedRoute>
  }
/>

<Route
  path="/reports/client"
  element={
    <ProtectedRoute
      allowedRoles={[
        ROLES.SUPER_ADMIN,
        ROLES.BRANCH_MANAGER,
        ROLES.CLIENT,
      ]}
    >
      <ClientReports />
    </ProtectedRoute>
  }
/>

<Route
  path="/reports/uniform"
  element={
    <ProtectedRoute
      allowedRoles={[
        ROLES.SUPER_ADMIN,
        ROLES.STORE_MANAGER,
      ]}
    >
      <UniformReports />
    </ProtectedRoute>
  }
/>
          {/* Page Not Found */}
          <Route path="/pnf" element={<PNF />} />
          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/pnf" replace />} />
        </Routes>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#ffffff",
              color: "#111111",
              border: "1px solid #E5E7EB",
              borderRadius: "10px",
              fontSize: "14px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            },
          }}
        />
      </BrowserRouter>
    </>
  );
}

export default App;
