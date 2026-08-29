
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

// Attendance Management
import AttendanceRegularization from "./pages/AttendanceRegularization";
import GeoFence from "./pages/GeoFence";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/attendance" element={<Attendance />} />

          {/* Branch / Venue Management */}
          <Route path="/branches" element={<Branches />} />
          <Route path="/branches/add" element={<AddBranch />} />
          <Route path="/branches/:id" element={<BranchDetails />} />
          <Route path="/branches/:id/edit" element={<EditBranch />} />

          {/* Attendance Management */}
          <Route
            path="/attendance/regularization"
            element={<AttendanceRegularization />}
          />
          <Route
            path="/attendance/geofence"
            element={<GeoFence />}
          />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

