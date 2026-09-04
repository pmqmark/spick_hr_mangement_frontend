import React, { useEffect, useState } from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Eye,
  Pencil,
  Trash2,
  FileText,
  X,
  CheckCircle,
  Clock,
  AlertTriangle,
  Download,
  User,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  getDocuments,
  getEmployees,
  addDocument,
  updateDocument,
  deleteDocument,
} from "../../data/employeeData";

// =====================================================
// DOCUMENT TYPES
// =====================================================

const documentTypes = [
  "Aadhaar Card",
  "PAN Card",
  "Driving License",
  "Passport",
  "Voter ID",
  "Police Verification",
  "Address Proof",
  "Education Certificate",
  "Experience Certificate",
  "Other",
];

// =====================================================
// EMPTY FORM
// =====================================================

const emptyForm = {
  employee: "",
  employeeCode: "",
  documentType: "",
  documentNumber: "",
  issueDate: "",
  expiryDate: "",
  fileName: "",
};

// =====================================================
// MAIN COMPONENT
// =====================================================

function EmployeeDocuments() {
  const location = useLocation();
  const navigate = useNavigate();

  // =====================================================
  // DATA FROM EMPLOYEE DATA
  // =====================================================

  const [documents, setDocuments] = useState(() => getDocuments());

  const [employees, setEmployees] = useState(() => getEmployees());

  // =====================================================
  // UI STATE
  // =====================================================

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);

  const [editingDocument, setEditingDocument] = useState(null);

  const [viewDocument, setViewDocument] = useState(null);

  const [deleteDocumentState, setDeleteDocumentState] = useState(null);

  const [openMenu, setOpenMenu] = useState(null);

  const [formData, setFormData] = useState(emptyForm);

  // =====================================================
  // REFRESH DATA
  // =====================================================

  const refreshData = () => {
    setDocuments(getDocuments());
    setEmployees(getEmployees());
  };

  // =====================================================
  // HANDLE NAVIGATION FROM EMPLOYEE DETAILS
  // =====================================================

  useEffect(() => {
    const state = location.state;

    if (!state?.openAddDocument) {
      return;
    }

    setEditingDocument(null);

    setFormData({
      employee: state.employee || "",
      employeeCode: state.employeeCode || "",
      documentType: "",
      documentNumber: "",
      issueDate: "",
      expiryDate: "",
      fileName: "",
    });

    setOpenMenu(null);
    setViewDocument(null);
    setDeleteDocumentState(null);
    setShowForm(true);

    // Clear navigation state so refresh/back does not reopen modal
    navigate(location.pathname, {
      replace: true,
      state: {},
    });
  }, [location.state, location.pathname, navigate]);

  // =====================================================
  // FILTER
  // =====================================================

  const filteredDocuments = documents.filter((document) => {
    const searchValue = search.trim().toLowerCase();

    const employeeName = (
      document.employeeName ||
      document.employee ||
      ""
    ).toLowerCase();

    const employeeCode = (
      document.employeeCode || ""
    ).toLowerCase();

    const documentType = (
      document.documentType || ""
    ).toLowerCase();

    const documentNumber = (
      document.documentNumber || ""
    ).toLowerCase();

    const matchesSearch =
      employeeName.includes(searchValue) ||
      employeeCode.includes(searchValue) ||
      documentType.includes(searchValue) ||
      documentNumber.includes(searchValue);

    const matchesStatus =
      statusFilter === "All" ||
      document.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // =====================================================
  // ADD DOCUMENT
  // =====================================================

  const handleAddDocument = () => {
    setEditingDocument(null);

    setFormData({
      ...emptyForm,
    });

    setOpenMenu(null);
    setShowForm(true);
  };

  // =====================================================
  // EDIT DOCUMENT
  // =====================================================

  const handleEditDocument = (document) => {
    setEditingDocument(document);

    setFormData({
      employee:
        document.employeeName ||
        document.employee ||
        "",
      employeeCode:
        document.employeeCode || "",
      documentType:
        document.documentType || "",
      documentNumber:
        document.documentNumber || "",
      issueDate:
        document.issueDate || "",
      expiryDate:
        document.expiryDate || "",
      fileName:
        document.fileName || "",
    });

    setOpenMenu(null);
    setShowForm(true);
  };

  // =====================================================
  // FORM CHANGE
  // =====================================================

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =====================================================
  // EMPLOYEE CHANGE
  // =====================================================

  const handleEmployeeChange = (event) => {
    const employeeName = event.target.value;

    const selectedEmployee = employees.find(
      (employee) =>
        employee.name === employeeName
    );

    setFormData((previous) => ({
      ...previous,
      employee: employeeName,
      employeeCode:
        selectedEmployee?.employeeCode || "",
    }));
  };

  // =====================================================
  // FILE CHANGE
  // =====================================================

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setFormData((previous) => ({
      ...previous,
      fileName: file.name,
    }));
  };

  // =====================================================
  // CLOSE FORM
  // =====================================================

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingDocument(null);

    setFormData({
      ...emptyForm,
    });
  };

  // =====================================================
  // SAVE DOCUMENT
  // =====================================================

  const handleSaveDocument = (event) => {
    event.preventDefault();

    if (
      !formData.employee.trim() ||
      !formData.documentType ||
      !formData.documentNumber.trim()
    ) {
      alert("Please fill all required fields.");
      return;
    }

    // Find employee from employeeData
    const selectedEmployee = employees.find(
      (employee) =>
        employee.name === formData.employee.trim()
    );

    // ===================================================
    // EDIT
    // ===================================================

    if (editingDocument) {
      updateDocument(editingDocument.id, {
        employeeId:
          editingDocument.employeeId ||
          selectedEmployee?.id ||
          null,

        employeeName:
          formData.employee.trim(),

        employeeCode:
          formData.employeeCode.trim(),

        documentType:
          formData.documentType,

        documentNumber:
          formData.documentNumber.trim(),

        issueDate:
          formData.issueDate,

        expiryDate:
          formData.expiryDate,

        fileName:
          formData.fileName ||
          editingDocument.fileName ||
          "",

        status:
          editingDocument.status || "Pending",
      });
    }

    // ===================================================
    // ADD
    // ===================================================

    else {
      addDocument({
        employeeId:
          selectedEmployee?.id || null,

        employeeName:
          formData.employee.trim(),

        employeeCode:
          formData.employeeCode.trim(),

        documentType:
          formData.documentType,

        documentNumber:
          formData.documentNumber.trim(),

        issueDate:
          formData.issueDate,

        expiryDate:
          formData.expiryDate,

        fileName:
          formData.fileName ||
          "No file selected",

        status: "Pending",
      });
    }

    // Refresh from localStorage
    refreshData();

    handleCloseForm();
  };

  // =====================================================
  // VERIFY / MARK PENDING
  // =====================================================

  const handleToggleVerification = (documentId) => {
    const document = documents.find(
      (item) =>
        Number(item.id) === Number(documentId)
    );

    if (!document) return;

    updateDocument(documentId, {
      status:
        document.status === "Verified"
          ? "Pending"
          : "Verified",
    });

    refreshData();

    setOpenMenu(null);
  };

  // =====================================================
  // DELETE
  // =====================================================

  const handleDeleteDocument = () => {
    if (!deleteDocumentState) return;

    deleteDocument(deleteDocumentState.id);

    refreshData();

    setDeleteDocumentState(null);
    setOpenMenu(null);
  };

  // =====================================================
  // DOWNLOAD
  // =====================================================

  const handleDownload = (document) => {
    if (!document.fileName) return;

    alert(
      `Download functionality will use the uploaded file: ${document.fileName}`
    );
  };

  // =====================================================
  // SUMMARY
  // =====================================================

  const totalDocuments = documents.length;

  const verifiedDocuments = documents.filter(
    (document) =>
      document.status === "Verified"
  ).length;

  const pendingDocuments = documents.filter(
    (document) =>
      document.status === "Pending"
  ).length;

  // =====================================================
  // DATE FORMAT
  // =====================================================

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (
      Number.isNaN(parsedDate.getTime())
    ) {
      return date;
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <DashboardLayout>
      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Employee Documents
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage and verify employee documents.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddDocument}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
        >
          <Plus size={18} />
          Add Document
        </button>
      </div>

      {/* =================================================
          SUMMARY CARDS
      ================================================= */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          icon={FileText}
          title="Total Documents"
          value={totalDocuments}
        />

        <SummaryCard
          icon={CheckCircle}
          title="Verified"
          value={verifiedDocuments}
        />

        <SummaryCard
          icon={Clock}
          title="Pending"
          value={pendingDocuments}
        />
      </div>

      {/* =================================================
          TABLE CARD
      ================================================= */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* FILTER BAR */}

        <div className="flex flex-col gap-4 border-b border-gray-200 p-4 lg:flex-row lg:items-center lg:justify-between">
          {/* SEARCH */}

          <div className="relative w-full lg:max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search employee, code or document..."
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            />
          </div>

          {/* STATUS FILTER */}

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">
              Status:
            </span>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
              className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            >
              <option value="All">
                All
              </option>

              <option value="Verified">
                Verified
              </option>

              <option value="Pending">
                Pending
              </option>
            </select>
          </div>
        </div>

        {/* =================================================
            TABLE
        ================================================= */}

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Employee
                </th>

                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Document
                </th>

                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Document Number
                </th>

                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Issue Date
                </th>

                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Expiry Date
                </th>

                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Status
                </th>

                <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredDocuments.length > 0 ? (
                filteredDocuments.map((document) => (
                  <tr
                    key={document.id}
                    className="transition hover:bg-gray-50"
                  >
                    {/* EMPLOYEE */}

                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-[#C51F32]">
                          <User size={18} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {document.employeeName ||
                              document.employee ||
                              "—"}
                          </p>

                          <p className="text-xs text-gray-500">
                            {document.employeeCode ||
                              "—"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* DOCUMENT */}

                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FileText
                          size={17}
                          className="text-gray-400"
                        />

                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {document.documentType}
                          </p>

                          <p className="text-xs text-gray-500">
                            {document.fileName ||
                              "No file"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* NUMBER */}

                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                      {document.documentNumber ||
                        "—"}
                    </td>

                    {/* ISSUE DATE */}

                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                      {formatDate(
                        document.issueDate
                      )}
                    </td>

                    {/* EXPIRY DATE */}

                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                      {formatDate(
                        document.expiryDate
                      )}
                    </td>

                    {/* STATUS */}

                    <td className="whitespace-nowrap px-6 py-4">
                      {document.status ===
                      "Verified" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                          <CheckCircle
                            size={13}
                          />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-50 px-2.5 py-1 text-xs font-semibold text-yellow-700">
                          <Clock size={13} />
                          Pending
                        </span>
                      )}
                    </td>

                    {/* ACTIONS */}

                    <td className="relative whitespace-nowrap px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(
                            openMenu ===
                              document.id
                              ? null
                              : document.id
                          )
                        }
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
                      >
                        <MoreVertical
                          size={18}
                        />
                      </button>

                      {openMenu ===
                        document.id && (
                        <div className="absolute right-6 top-12 z-30 w-48 rounded-lg border border-gray-200 bg-white py-1 text-left shadow-lg">
                          <button
                            type="button"
                            onClick={() => {
                              setViewDocument(
                                document
                              );
                              setOpenMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <Eye size={16} />
                            View
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleEditDocument(
                                document
                              )
                            }
                            className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <Pencil
                              size={16}
                            />
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleToggleVerification(
                                document.id
                              )
                            }
                            className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <ShieldCheck
                              size={16}
                            />
                            {document.status ===
                            "Verified"
                              ? "Mark Pending"
                              : "Verify"}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setDeleteDocumentState(
                                document
                              );
                              setOpenMenu(
                                null
                              );
                            }}
                            className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                          >
                            <Trash2
                              size={16}
                            />
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-6 py-12 text-center"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                        <FileText size={22} />
                      </div>

                      <p className="text-sm font-semibold text-gray-900">
                        No documents found
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Try changing your search
                        or filter.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* =================================================
          ADD / EDIT MODAL
      ================================================= */}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl">
            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingDocument
                    ? "Edit Document"
                    : "Add Document"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {editingDocument
                    ? "Update employee document details."
                    : "Add a new document for an employee."}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseForm}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            {/* FORM */}

            <form
              onSubmit={handleSaveDocument}
              className="space-y-5 p-6"
            >
              {/* EMPLOYEE */}

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Employee
                    <span className="text-red-500">
                      *
                    </span>
                  </label>

                  <select
                    name="employee"
                    value={formData.employee}
                    onChange={handleEmployeeChange}
                    disabled={Boolean(
                      editingDocument
                    )}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32] disabled:bg-gray-100"
                  >
                    <option value="">
                      Select Employee
                    </option>

                    {employees.map(
                      (employee) => (
                        <option
                          key={employee.id}
                          value={employee.name}
                        >
                          {employee.name} (
                          {employee.employeeCode})
                        </option>
                      )
                    )}
                  </select>
                </div>

                {/* EMPLOYEE CODE */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Employee Code
                  </label>

                  <input
                    type="text"
                    name="employeeCode"
                    value={formData.employeeCode}
                    onChange={handleFormChange}
                    readOnly
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-600 outline-none"
                  />
                </div>
              </div>

              {/* DOCUMENT TYPE / NUMBER */}

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Document Type
                    <span className="text-red-500">
                      *
                    </span>
                  </label>

                  <select
                    name="documentType"
                    value={
                      formData.documentType
                    }
                    onChange={
                      handleFormChange
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  >
                    <option value="">
                      Select Document
                    </option>

                    {documentTypes.map(
                      (type) => (
                        <option
                          key={type}
                          value={type}
                        >
                          {type}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Document Number
                    <span className="text-red-500">
                      *
                    </span>
                  </label>

                  <input
                    type="text"
                    name="documentNumber"
                    value={
                      formData.documentNumber
                    }
                    onChange={
                      handleFormChange
                    }
                    placeholder="Enter document number"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  />
                </div>
              </div>

              {/* DATES */}

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Issue Date
                  </label>

                  <div className="relative">
                    <CalendarDays
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="date"
                      name="issueDate"
                      value={
                        formData.issueDate
                      }
                      onChange={
                        handleFormChange
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 pl-10 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Expiry Date
                  </label>

                  <div className="relative">
                    <CalendarDays
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="date"
                      name="expiryDate"
                      value={
                        formData.expiryDate
                      }
                      onChange={
                        handleFormChange
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 pl-10 text-sm outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                    />
                  </div>
                </div>
              </div>

              {/* FILE */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Document File
                </label>

                <input
                  type="file"
                  onChange={handleFileChange}
                  className="block w-full rounded-lg border border-gray-300 bg-white text-sm text-gray-600 file:mr-4 file:border-0 file:bg-gray-100 file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-gray-700"
                />

                {formData.fileName && (
                  <p className="mt-2 text-xs text-gray-500">
                    Selected file:{" "}
                    <span className="font-medium text-gray-700">
                      {formData.fileName}
                    </span>
                  </p>
                )}
              </div>

              {/* ACTIONS */}

              <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
                >
                  {editingDocument
                    ? "Update Document"
                    : "Save Document"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================
          VIEW MODAL
      ================================================= */}

      {viewDocument && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Document Details
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  View document information.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setViewDocument(null)
                }
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <DocumentDetail
                icon={User}
                label="Employee"
                value={
                  viewDocument.employeeName ||
                  viewDocument.employee
                }
              />

              <DocumentDetail
                icon={FileText}
                label="Document Type"
                value={
                  viewDocument.documentType
                }
              />

              <DocumentDetail
                icon={ShieldCheck}
                label="Document Number"
                value={
                  viewDocument.documentNumber
                }
              />

              <DocumentDetail
                icon={CalendarDays}
                label="Issue Date"
                value={formatDate(
                  viewDocument.issueDate
                )}
              />

              <DocumentDetail
                icon={CalendarDays}
                label="Expiry Date"
                value={formatDate(
                  viewDocument.expiryDate
                )}
              />

              <DocumentDetail
                icon={FileText}
                label="File"
                value={
                  viewDocument.fileName ||
                  "No file"
                }
              />

              <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
                <div className="flex items-center gap-3">
                  {viewDocument.status ===
                  "Verified" ? (
                    <CheckCircle
                      size={20}
                      className="text-green-600"
                    />
                  ) : (
                    <AlertTriangle
                      size={20}
                      className="text-yellow-600"
                    />
                  )}

                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Verification Status
                    </p>

                    <p className="text-sm text-gray-500">
                      {viewDocument.status}
                    </p>
                  </div>
                </div>

                {viewDocument.fileName && (
                  <button
                    type="button"
                    onClick={() =>
                      handleDownload(
                        viewDocument
                      )
                    }
                    className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                  >
                    <Download size={16} />
                    Download
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================
          DELETE MODAL
      ================================================= */}

      {deleteDocumentState && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-2xl">
            <div className="p-6">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-[#C51F32]">
                <Trash2 size={22} />
              </div>

              <h2 className="text-center text-lg font-bold text-gray-900">
                Delete Document?
              </h2>

              <p className="mt-2 text-center text-sm text-gray-500">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-gray-700">
                  {
                    deleteDocumentState.documentType
                  }
                </span>{" "}
                for{" "}
                <span className="font-semibold text-gray-700">
                  {deleteDocumentState.employeeName ||
                    deleteDocumentState.employee}
                </span>
                ? This action cannot be undone.
              </p>

              <div className="mt-6 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setDeleteDocumentState(
                      null
                    )
                  }
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={
                    handleDeleteDocument
                  }
                  className="rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

// =====================================================
// SUMMARY CARD
// =====================================================

function SummaryCard({
  icon: Icon,
  title,
  value,
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <p className="mt-1 text-2xl font-bold text-gray-900">
            {value}
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-50 text-[#C51F32]">
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

// =====================================================
// DOCUMENT DETAIL
// =====================================================

function DocumentDetail({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50 text-gray-500">
        <Icon size={18} />
      </div>

      <div>
        <p className="text-xs font-medium text-gray-500">
          {label}
        </p>

        <p className="mt-0.5 text-sm font-semibold text-gray-900">
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

export default EmployeeDocuments;

