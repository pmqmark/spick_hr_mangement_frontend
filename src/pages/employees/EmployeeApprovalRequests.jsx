// src/pages/employees/EmployeeApprovalRequests.jsx

import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Search,
  Eye,
  CheckCircle,
  XCircle,
  X,
  User,
  Phone,
  Mail,
  MapPin,
  Building2,
  Briefcase,
  CalendarDays,
  FileText,
  Clock,
  AlertTriangle,
  ShieldCheck,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  getEmployeeApprovalRequests,
  approveEmployeeApprovalRequest,
  rejectEmployeeApprovalRequest,
} from "../../data/employeeApprovalData";

/* ============================================================
   HELPERS
============================================================ */

const formatDate = (date) => {
  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusClasses = (status) => {
  switch (status) {
    case "Approved":
      return "bg-green-50 text-green-700 border-green-200";

    case "Rejected":
      return "bg-red-50 text-red-700 border-red-200";

    default:
      return "bg-yellow-50 text-yellow-700 border-yellow-200";
  }
};

/* ============================================================
   COMPONENT
============================================================ */

const EmployeeApprovalRequests = () => {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);

  const [activeTab, setActiveTab] = useState("All");

  const [search, setSearch] = useState("");

  const [selectedRequest, setSelectedRequest] =
    useState(null);

  const [approveRequest, setApproveRequest] =
    useState(null);

  const [rejectRequest, setRejectRequest] =
    useState(null);

  const [rejectionReason, setRejectionReason] =
    useState("");

  /* ==========================================================
     LOAD DATA
  ========================================================== */

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = () => {
    setRequests(getEmployeeApprovalRequests());
  };

  /* ==========================================================
     COUNTS
  ========================================================== */

  const allCount = requests.length;

  const approvedCount = requests.filter(
    (request) => request.status === "Approved"
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "Rejected"
  ).length;

  /* ==========================================================
     FILTER
  ========================================================== */

  const filteredRequests = useMemo(() => {
    let result = [...requests];

    if (activeTab === "Approved") {
      result = result.filter(
        (request) => request.status === "Approved"
      );
    }

    if (activeTab === "Rejected") {
      result = result.filter(
        (request) => request.status === "Rejected"
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((request) => {
        return (
          request.name
            ?.toLowerCase()
            .includes(query) ||
          request.mobile
            ?.toLowerCase()
            .includes(query) ||
          request.email
            ?.toLowerCase()
            .includes(query) ||
          request.branch
            ?.toLowerCase()
            .includes(query) ||
          request.designation
            ?.toLowerCase()
            .includes(query) ||
          request.department
            ?.toLowerCase()
            .includes(query)
        );
      });
    }

    return result;
  }, [requests, activeTab, search]);

  /* ==========================================================
     APPROVE
  ========================================================== */

  const handleApprove = () => {
    if (!approveRequest) return;

    const result =
      approveEmployeeApprovalRequest(
        approveRequest.id
      );

    if (!result.success) {
      alert(result.message);
      return;
    }

    setApproveRequest(null);

    loadRequests();

    alert(
      `Employee approved successfully.\n\n${result.employee.name} has been added to Employees and the submitted documents have been added to Employee Documents.`
    );
  };

  /* ==========================================================
     REJECT
  ========================================================== */

  const handleReject = () => {
    if (!rejectRequest) return;

    const result =
      rejectEmployeeApprovalRequest(
        rejectRequest.id,
        rejectionReason.trim()
      );

    if (!result.success) {
      alert(result.message);
      return;
    }

    setRejectRequest(null);
    setRejectionReason("");

    loadRequests();

    alert("Employee approval request rejected.");
  };

  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <DashboardLayout>
      <div className="p-6">

        {/* ====================================================
            HEADER
        ==================================================== */}

        <div className="flex flex-col gap-4 mb-6 md:flex-row md:items-center md:justify-between">

          <div className="flex items-center gap-3">

            <button
              onClick={() => navigate("/employees")}
              className="w-10 h-10 rounded-lg border border-[#E5E5E5] bg-white flex items-center justify-center hover:bg-gray-50 transition"
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Employee Approval Requests
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Review and manage new employee applications.
              </p>
            </div>

          </div>

        </div>

        {/* ====================================================
            TABS
        ==================================================== */}

        <div className="bg-white border border-[#E5E5E5] rounded-xl mb-6">

          <div className="flex items-center border-b border-[#E5E5E5]">

            {/* ALL */}

            <button
              onClick={() => setActiveTab("All")}
              className={`px-6 py-4 text-sm font-medium border-b-2 transition ${
                activeTab === "All"
                  ? "border-[#C51F32] text-[#C51F32]"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              All
              <span className="ml-2 text-xs">
                ({allCount})
              </span>
            </button>

            {/* APPROVED */}

            <button
              onClick={() => setActiveTab("Approved")}
              className={`px-6 py-4 text-sm font-medium border-b-2 transition ${
                activeTab === "Approved"
                  ? "border-[#C51F32] text-[#C51F32]"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Approved
              <span className="ml-2 text-xs">
                ({approvedCount})
              </span>
            </button>

            {/* REJECTED */}

            <button
              onClick={() => setActiveTab("Rejected")}
              className={`px-6 py-4 text-sm font-medium border-b-2 transition ${
                activeTab === "Rejected"
                  ? "border-[#C51F32] text-[#C51F32]"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Rejected
              <span className="ml-2 text-xs">
                ({rejectedCount})
              </span>
            </button>

          </div>

          {/* ==================================================
              SEARCH
          ================================================== */}

          <div className="p-4">

            <div className="relative max-w-md">

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search employee requests..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="w-full pl-10 pr-4 py-2.5 border border-[#E5E5E5] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C51F32]/20 focus:border-[#C51F32]"
              />

            </div>

          </div>

        </div>

        {/* ====================================================
            TABLE
        ==================================================== */}

        <div className="bg-white border border-[#E5E5E5] rounded-xl overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50 border-b border-[#E5E5E5]">

                <tr>

                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Employee
                  </th>

                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Contact
                  </th>

                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Branch
                  </th>

                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Designation
                  </th>

                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Submitted Date
                  </th>

                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Status
                  </th>

                  <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-[#E5E5E5]">

                {filteredRequests.length === 0 ? (

                  <tr>

                    <td
                      colSpan="7"
                      className="px-6 py-12 text-center"
                    >

                      <FileText
                        size={40}
                        className="mx-auto text-gray-300 mb-3"
                      />

                      <p className="text-gray-500">
                        No approval requests found.
                      </p>

                    </td>

                  </tr>

                ) : (

                  filteredRequests.map((request) => (

                    <tr
                      key={request.id}
                      className="hover:bg-gray-50 transition"
                    >

                      {/* EMPLOYEE */}

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 rounded-full bg-[#C51F32]/10 text-[#C51F32] flex items-center justify-center">
                            <User size={18} />
                          </div>

                          <div>

                            <p className="font-medium text-gray-900">
                              {request.name}
                            </p>

                            <p className="text-xs text-gray-500">
                              Request #{request.id}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* CONTACT */}

                      <td className="px-6 py-4">

                        <p className="text-sm text-gray-700">
                          {request.mobile}
                        </p>

                        <p className="text-xs text-gray-500">
                          {request.email || "-"}
                        </p>

                      </td>

                      {/* BRANCH */}

                      <td className="px-6 py-4 text-sm text-gray-700">
                        {request.branch}
                      </td>

                      {/* DESIGNATION */}

                      <td className="px-6 py-4">

                        <p className="text-sm text-gray-700">
                          {request.designation}
                        </p>

                        <p className="text-xs text-gray-500">
                          {request.department}
                        </p>

                      </td>

                      {/* SUBMITTED DATE */}

                      <td className="px-6 py-4 text-sm text-gray-700">
                        {formatDate(
                          request.submittedDate
                        )}
                      </td>

                      {/* STATUS */}

                      <td className="px-6 py-4">

                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-medium ${getStatusClasses(
                            request.status
                          )}`}
                        >
                          {request.status}
                        </span>

                      </td>

                      {/* ACTIONS */}

                      <td className="px-6 py-4">

                        <div className="flex items-center justify-end gap-2">

                          

                         {/* ACTIONS */}

<td className="px-6 py-4">

  <div className="flex items-center justify-end gap-2">

    {/* VIEW */}

    <button
      onClick={() =>
        setSelectedRequest(request)
      }
      title="View"
      className="w-9 h-9 rounded-lg border border-[#E5E5E5] flex items-center justify-center text-gray-600 hover:bg-gray-50"
    >
      <Eye size={17} />
    </button>

    {/* APPROVE */}

    {request.status === "Pending" && (
      <button
        onClick={() =>
          setApproveRequest(request)
        }
        title="Approve"
        className="px-3 py-2 rounded-lg bg-green-50 text-green-600 border border-green-200 hover:bg-green-100 text-sm font-medium transition"
      >
        Approve
      </button>
    )}

    {/* REJECT */}

    {request.status === "Pending" && (
      <button
        onClick={() =>
          setRejectRequest(request)
        }
        title="Reject"
        className="px-3 py-2 rounded-lg bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 text-sm font-medium transition"
      >
        Reject
      </button>
    )}

  </div>

</td>

                        </div>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* ======================================================
          VIEW REQUEST MODAL
      ====================================================== */}

      {selectedRequest && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">

            {/* HEADER */}

            <div className="flex items-center justify-between p-6 border-b border-[#E5E5E5]">

              <div>

                <h2 className="text-xl font-bold text-gray-900">
                  Employee Application
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Review submitted employee information and documents.
                </p>

              </div>

              <button
                onClick={() =>
                  setSelectedRequest(null)
                }
                className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center"
              >
                <X size={20} />
              </button>

            </div>

            <div className="p-6 space-y-6">

              {/* STATUS */}

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="text-lg font-semibold text-gray-900">
                    {selectedRequest.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    Request #{selectedRequest.id}
                  </p>

                </div>

                <span
                  className={`px-3 py-1.5 rounded-full border text-xs font-medium ${getStatusClasses(
                    selectedRequest.status
                  )}`}
                >
                  {selectedRequest.status}
                </span>

              </div>

              {/* PERSONAL INFORMATION */}

              <div className="border border-[#E5E5E5] rounded-xl p-5">

                <div className="flex items-center gap-2 mb-4">

                  <User
                    size={18}
                    className="text-[#C51F32]"
                  />

                  <h3 className="font-semibold text-gray-900">
                    Personal Information
                  </h3>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <DetailItem
                    icon={<User size={16} />}
                    label="Full Name"
                    value={selectedRequest.name}
                  />

                  <DetailItem
                    icon={<Phone size={16} />}
                    label="Mobile"
                    value={selectedRequest.mobile}
                  />

                  <DetailItem
                    icon={<Mail size={16} />}
                    label="Email"
                    value={selectedRequest.email}
                  />

                  <DetailItem
                    icon={<CalendarDays size={16} />}
                    label="Date of Birth"
                    value={formatDate(
                      selectedRequest.dateOfBirth
                    )}
                  />

                  <DetailItem
                    icon={<User size={16} />}
                    label="Gender"
                    value={selectedRequest.gender}
                  />

                  <DetailItem
                    icon={<ShieldCheck size={16} />}
                    label="Blood Group"
                    value={selectedRequest.bloodGroup}
                  />

                  <DetailItem
                    icon={<MapPin size={16} />}
                    label="Address"
                    value={selectedRequest.address}
                  />

                </div>

              </div>

              {/* EMPLOYMENT INFORMATION */}

              <div className="border border-[#E5E5E5] rounded-xl p-5">

                <div className="flex items-center gap-2 mb-4">

                  <Briefcase
                    size={18}
                    className="text-[#C51F32]"
                  />

                  <h3 className="font-semibold text-gray-900">
                    Employment Information
                  </h3>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <DetailItem
                    icon={<Building2 size={16} />}
                    label="Department"
                    value={selectedRequest.department}
                  />

                  <DetailItem
                    icon={<Briefcase size={16} />}
                    label="Designation"
                    value={selectedRequest.designation}
                  />

                  <DetailItem
                    icon={<Building2 size={16} />}
                    label="Branch"
                    value={selectedRequest.branch}
                  />

                  <DetailItem
                    icon={<Clock size={16} />}
                    label="Shift"
                    value={selectedRequest.shift}
                  />

                  <DetailItem
                    icon={<CalendarDays size={16} />}
                    label="Joining Date"
                    value={formatDate(
                      selectedRequest.joiningDate
                    )}
                  />

                  <DetailItem
                    icon={<Briefcase size={16} />}
                    label="Salary"
                    value={
                      selectedRequest.salary
                        ? `₹${Number(
                            selectedRequest.salary
                          ).toLocaleString("en-IN")}`
                        : "-"
                    }
                  />

                  <DetailItem
                    icon={<User size={16} />}
                    label="Supervisor"
                    value={selectedRequest.supervisor}
                  />

                  <DetailItem
                    icon={<User size={16} />}
                    label="Reporting Manager"
                    value={
                      selectedRequest.reportingManager
                    }
                  />

                  <DetailItem
                    icon={<Building2 size={16} />}
                    label="Client / Venue"
                    value={
                      selectedRequest.clientVenue
                    }
                  />

                </div>

              </div>

              {/* EMERGENCY CONTACT */}

              <div className="border border-[#E5E5E5] rounded-xl p-5">

                <div className="flex items-center gap-2 mb-4">

                  <AlertTriangle
                    size={18}
                    className="text-[#C51F32]"
                  />

                  <h3 className="font-semibold text-gray-900">
                    Emergency Contact
                  </h3>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                  <DetailItem
                    icon={<User size={16} />}
                    label="Name"
                    value={
                      selectedRequest
                        .emergencyContact?.name
                    }
                  />

                  <DetailItem
                    icon={<User size={16} />}
                    label="Relationship"
                    value={
                      selectedRequest
                        .emergencyContact?.relationship
                    }
                  />

                  <DetailItem
                    icon={<Phone size={16} />}
                    label="Mobile"
                    value={
                      selectedRequest
                        .emergencyContact?.mobile
                    }
                  />

                </div>

              </div>

              {/* =================================================
                  SUBMITTED DOCUMENTS
              ================================================= */}

              <div className="border border-[#E5E5E5] rounded-xl p-5">

                <div className="flex items-center justify-between mb-4">

                  <div className="flex items-center gap-2">

                    <FileText
                      size={18}
                      className="text-[#C51F32]"
                    />

                    <h3 className="font-semibold text-gray-900">
                      Submitted Documents
                    </h3>

                  </div>

                  <span className="text-xs text-gray-500">
                    {selectedRequest.documents?.length ||
                      0}{" "}
                    document
                    {(selectedRequest.documents?.length ||
                      0) !== 1
                      ? "s"
                      : ""}
                  </span>

                </div>

                {selectedRequest.documents?.length ? (

                  <div className="space-y-3">

                    {selectedRequest.documents.map(
                      (document, index) => (

                        <div
                          key={
                            document.id ||
                            document.requestDocumentId ||
                            index
                          }
                          className="flex items-center justify-between border border-[#E5E5E5] rounded-lg p-4"
                        >

                          <div className="flex items-center gap-3">

                            <div className="w-10 h-10 rounded-lg bg-red-50 text-[#C51F32] flex items-center justify-center">
                              <FileText size={19} />
                            </div>

                            <div>

                              <p className="text-sm font-medium text-gray-900">
                                {document.documentType ||
                                  document.type ||
                                  "Document"}
                              </p>

                              <p className="text-xs text-gray-500">
                                {document.fileName ||
                                  document.documentName ||
                                  "Submitted document"}
                              </p>

                            </div>

                          </div>

                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                              document.status ===
                              "Verified"
                                ? "bg-green-50 text-green-700"
                                : "bg-yellow-50 text-yellow-700"
                            }`}
                          >
                            {document.status ||
                              "Pending"}
                          </span>

                        </div>

                      )
                    )}

                  </div>

                ) : (

                  <div className="text-center py-8 text-gray-500 text-sm">
                    No documents submitted.
                  </div>

                )}

              </div>

              {/* REJECTION REASON */}

              {selectedRequest.status ===
                "Rejected" &&
                selectedRequest.rejectionReason && (

                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">

                    <div className="flex gap-3">

                      <AlertTriangle
                        size={18}
                        className="text-red-600 mt-0.5"
                      />

                      <div>

                        <p className="text-sm font-semibold text-red-800">
                          Rejection Reason
                        </p>

                        <p className="text-sm text-red-700 mt-1">
                          {
                            selectedRequest.rejectionReason
                          }
                        </p>

                      </div>

                    </div>

                  </div>

                )}

            </div>

            {/* FOOTER */}

            {selectedRequest.status ===
              "Pending" && (

              <div className="flex items-center justify-end gap-3 p-6 border-t border-[#E5E5E5]">

                <button
                  onClick={() => {
                    setSelectedRequest(null);
                    setRejectRequest(
                      selectedRequest
                    );
                  }}
                  className="px-5 py-2.5 border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50"
                >
                  Reject
                </button>

                <button
                  onClick={() => {
                    setSelectedRequest(null);
                    setApproveRequest(
                      selectedRequest
                    );
                  }}
                  className="px-5 py-2.5 bg-[#C51F32] text-white rounded-lg text-sm font-medium hover:bg-[#A91829]"
                >
                  Approve Employee
                </button>

              </div>

            )}

          </div>

        </div>
      )}

      {/* ======================================================
          APPROVE CONFIRMATION MODAL
      ====================================================== */}

      {approveRequest && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-xl w-full max-w-md">

            <div className="p-6">

              <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center mb-4">
                <CheckCircle size={25} />
              </div>

              <h2 className="text-lg font-bold text-gray-900">
                Approve Employee?
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Approving{" "}
                <span className="font-medium text-gray-900">
                  {approveRequest.name}
                </span>{" "}
                will add the employee to the employee database.
              </p>

              <div className="mt-4 bg-gray-50 rounded-lg p-4">

                <div className="flex items-center gap-2 text-sm text-gray-700">

                  <FileText size={17} />

                  <span>
                    {approveRequest.documents?.length ||
                      0}{" "}
                    submitted documents will also be added
                    to Employee Documents.
                  </span>

                </div>

              </div>

            </div>

            <div className="flex items-center justify-end gap-3 p-5 border-t border-[#E5E5E5]">

              <button
                onClick={() =>
                  setApproveRequest(null)
                }
                className="px-4 py-2.5 border border-[#E5E5E5] rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleApprove}
                className="px-4 py-2.5 bg-[#C51F32] text-white rounded-lg text-sm font-medium hover:bg-[#A91829]"
              >
                Approve
              </button>

            </div>

          </div>

        </div>
      )}

      {/* ======================================================
          REJECT MODAL
      ====================================================== */}

      {rejectRequest && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-xl w-full max-w-md">

            <div className="p-6">

              <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-4">
                <XCircle size={25} />
              </div>

              <h2 className="text-lg font-bold text-gray-900">
                Reject Employee Request?
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Rejecting{" "}
                <span className="font-medium text-gray-900">
                  {rejectRequest.name}
                </span>{" "}
                will keep the request in rejection history.
              </p>

              <div className="mt-5">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rejection Reason
                </label>

                <textarea
                  value={rejectionReason}
                  onChange={(e) =>
                    setRejectionReason(
                      e.target.value
                    )
                  }
                  rows="4"
                  placeholder="Enter rejection reason..."
                  className="w-full border border-[#E5E5E5] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C51F32]/20 focus:border-[#C51F32] resize-none"
                />

              </div>

            </div>

            <div className="flex items-center justify-end gap-3 p-5 border-t border-[#E5E5E5]">

              <button
                onClick={() => {
                  setRejectRequest(null);
                  setRejectionReason("");
                }}
                className="px-4 py-2.5 border border-[#E5E5E5] rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleReject}
                className="px-4 py-2.5 bg-[#C51F32] text-white rounded-lg text-sm font-medium hover:bg-[#A91829]"
              >
                Reject Request
              </button>

            </div>

          </div>

        </div>
      )}

    </DashboardLayout>
  );
};

/* ============================================================
   DETAIL ITEM
============================================================ */

const DetailItem = ({
  icon,
  label,
  value,
}) => {
  return (
    <div>

      <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
        {icon}
        <span>{label}</span>
      </div>

      <p className="text-sm font-medium text-gray-900 break-words">
        {value || "-"}
      </p>

    </div>
  );
};

export default EmployeeApprovalRequests;