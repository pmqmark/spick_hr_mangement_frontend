import React, { useState } from "react";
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

import DashboardLayout from "../../components/layout/DashboardLayout";

// =====================================================
// DUMMY DOCUMENT DATA
// =====================================================

const initialDocuments = [
  {
    id: 1,
    employee: "Arun Kumar",
    employeeCode: "KOC-SEC-26-001",
    documentType: "Aadhaar Card",
    documentNumber: "XXXX-XXXX-1234",
    issueDate: "2022-01-10",
    expiryDate: "",
    status: "Verified",
    fileName: "arun-aadhaar.pdf",
  },
  {
    id: 2,
    employee: "Arun Kumar",
    employeeCode: "KOC-SEC-26-001",
    documentType: "PAN Card",
    documentNumber: "ABCDE1234F",
    issueDate: "2022-02-15",
    expiryDate: "",
    status: "Pending",
    fileName: "arun-pan.pdf",
  },
  {
    id: 3,
    employee: "Rahul Raj",
    employeeCode: "KOC-SEC-26-002",
    documentType: "Driving License",
    documentNumber: "KL123456789",
    issueDate: "2023-03-20",
    expiryDate: "2033-03-20",
    status: "Verified",
    fileName: "rahul-driving-license.pdf",
  },
  {
    id: 4,
    employee: "Vishnu Prasad",
    employeeCode: "TSR-SEC-26-001",
    documentType: "Police Verification",
    documentNumber: "PV-TSR-2026-001",
    issueDate: "2026-08-01",
    expiryDate: "2027-08-01",
    status: "Pending",
    fileName: "vishnu-police-verification.pdf",
  },
  {
    id: 5,
    employee: "Suresh Kumar",
    employeeCode: "CLT-SEC-26-001",
    documentType: "Aadhaar Card",
    documentNumber: "XXXX-XXXX-5678",
    issueDate: "2021-05-05",
    expiryDate: "",
    status: "Verified",
    fileName: "suresh-aadhaar.pdf",
  },
];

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
  const [documents, setDocuments] = useState(initialDocuments);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);

  const [editingDocument, setEditingDocument] = useState(null);

  const [viewDocument, setViewDocument] = useState(null);

  const [deleteDocument, setDeleteDocument] = useState(null);

  const [openMenu, setOpenMenu] = useState(null);

  const [formData, setFormData] = useState(emptyForm);

  // =====================================================
  // FILTER
  // =====================================================

  const filteredDocuments = documents.filter((document) => {
    const searchValue = search.trim().toLowerCase();

    const matchesSearch =
      document.employee.toLowerCase().includes(searchValue) ||
      document.employeeCode.toLowerCase().includes(searchValue) ||
      document.documentType.toLowerCase().includes(searchValue) ||
      document.documentNumber.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "All" || document.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // =====================================================
  // ADD DOCUMENT
  // =====================================================

  const handleAddDocument = () => {
    console.log("Add Document clicked");

    setEditingDocument(null);

    setFormData({
      employee: "",
      employeeCode: "",
      documentType: "",
      documentNumber: "",
      issueDate: "",
      expiryDate: "",
      fileName: "",
    });

    setOpenMenu(null);
    setShowForm(true);
  };

  // =====================================================
  // EDIT DOCUMENT
  // =====================================================

  const handleEditDocument = (document) => {
    console.log("Edit Document clicked:", document);

    setEditingDocument(document);

    setFormData({
      employee: document.employee || "",
      employeeCode: document.employeeCode || "",
      documentType: document.documentType || "",
      documentNumber: document.documentNumber || "",
      issueDate: document.issueDate || "",
      expiryDate: document.expiryDate || "",
      fileName: document.fileName || "",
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
      employee: "",
      employeeCode: "",
      documentType: "",
      documentNumber: "",
      issueDate: "",
      expiryDate: "",
      fileName: "",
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

    // EDIT
    if (editingDocument) {
      setDocuments((previousDocuments) =>
        previousDocuments.map((document) =>
          document.id === editingDocument.id
            ? {
                ...document,
                employee: formData.employee.trim(),
                employeeCode: formData.employeeCode.trim(),
                documentType: formData.documentType,
                documentNumber: formData.documentNumber.trim(),
                issueDate: formData.issueDate,
                expiryDate: formData.expiryDate,
                fileName:
                  formData.fileName || document.fileName || "",
              }
            : document
        )
      );
    }

    // ADD
    else {
      const newDocument = {
        id: Date.now(),
        employee: formData.employee.trim(),
        employeeCode: formData.employeeCode.trim(),
        documentType: formData.documentType,
        documentNumber: formData.documentNumber.trim(),
        issueDate: formData.issueDate,
        expiryDate: formData.expiryDate,
        fileName: formData.fileName || "No file selected",
        status: "Pending",
      };

      setDocuments((previousDocuments) => [
        ...previousDocuments,
        newDocument,
      ]);
    }

    handleCloseForm();
  };

  // =====================================================
  // VERIFY
  // =====================================================

  const handleToggleVerification = (documentId) => {
    setDocuments((previousDocuments) =>
      previousDocuments.map((document) =>
        document.id === documentId
          ? {
              ...document,
              status:
                document.status === "Verified"
                  ? "Pending"
                  : "Verified",
            }
          : document
      )
    );

    setOpenMenu(null);
  };

  // =====================================================
  // DELETE
  // =====================================================

  const handleDeleteDocument = () => {
    if (!deleteDocument) return;

    setDocuments((previousDocuments) =>
      previousDocuments.filter(
        (document) => document.id !== deleteDocument.id
      )
    );

    setDeleteDocument(null);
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
    (document) => document.status === "Verified"
  ).length;

  const pendingDocuments = documents.filter(
    (document) => document.status === "Pending"
  ).length;

  // =====================================================
  // DATE FORMAT
  // =====================================================

  const formatDate = (date) => {
    if (!date) return "—";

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

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <DashboardLayout>

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-[#111111]">
            Employee Documents
          </h1>

          <p className="mt-1 text-sm text-[#777777]">
            Manage and verify employee documents.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddDocument}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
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
          label="Total Documents"
          value={totalDocuments}
          icon={<FileText size={21} />}
          iconClass="bg-[#FDF1F3] text-[#C51F32]"
        />

        <SummaryCard
          label="Verified Documents"
          value={verifiedDocuments}
          icon={<CheckCircle size={21} />}
          iconClass="bg-green-50 text-green-600"
        />

        <SummaryCard
          label="Pending Verification"
          value={pendingDocuments}
          icon={<Clock size={21} />}
          iconClass="bg-orange-50 text-orange-600"
        />

      </div>

      {/* =================================================
          TABLE
      ================================================= */}

      <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        {/* TABLE HEADER */}

        <div className="flex flex-col gap-4 border-b border-[#EEEEEE] p-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h2 className="text-base font-semibold text-[#111111]">
              Documents
            </h2>

            <p className="mt-1 text-xs text-[#777777]">
              View, verify and manage employee documents.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            {/* SEARCH */}

            <div className="relative w-full sm:w-72">

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
              />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search documents..."
                className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              />

            </div>

            {/* FILTER */}

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
              className="rounded-lg border border-[#DDDDDD] bg-white px-3 py-2.5 text-sm text-[#555555] outline-none focus:border-[#C51F32]"
            >
              <option value="All">
                All Status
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

        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px]">

            <thead>

              <tr className="border-b border-[#EEEEEE] bg-[#FAFAFA]">

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Employee
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Document
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Document Number
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Issue Date
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Expiry Date
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Status
                </th>

                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredDocuments.map((document) => (

                <tr
                  key={document.id}
                  className="border-b border-[#F0F0F0] transition hover:bg-[#FCFCFC]"
                >

                  {/* EMPLOYEE */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDF1F3] text-[#C51F32]">
                        <User size={16} />
                      </div>

                      <div>

                        <p className="text-sm font-semibold text-[#222222]">
                          {document.employee}
                        </p>

                        <p className="mt-0.5 text-xs text-[#888888]">
                          {document.employeeCode ||
                            "No employee code"}
                        </p>

                      </div>

                    </div>

                  </td>

                  {/* DOCUMENT */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2">

                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#FDF1F3] text-[#C51F32]">
                        <FileText size={15} />
                      </div>

                      <div>

                        <p className="text-sm font-medium text-[#333333]">
                          {document.documentType}
                        </p>

                        <p className="mt-0.5 text-xs text-[#999999]">
                          {document.fileName ||
                            "No file attached"}
                        </p>

                      </div>

                    </div>

                  </td>

                  {/* NUMBER */}

                  <td className="px-5 py-4">
                    <p className="text-sm text-[#555555]">
                      {document.documentNumber}
                    </p>
                  </td>

                  {/* ISSUE DATE */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2">

                      <CalendarDays
                        size={15}
                        className="text-[#999999]"
                      />

                      <p className="text-sm text-[#555555]">
                        {formatDate(document.issueDate)}
                      </p>

                    </div>

                  </td>

                  {/* EXPIRY DATE */}

                  <td className="px-5 py-4">

                    <p className="text-sm text-[#555555]">
                      {document.expiryDate
                        ? formatDate(document.expiryDate)
                        : "No expiry"}
                    </p>

                  </td>

                  {/* STATUS */}

                  <td className="px-5 py-4">

                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        document.status === "Verified"
                          ? "bg-green-50 text-green-700"
                          : "bg-orange-50 text-orange-700"
                      }`}
                    >
                      {document.status}
                    </span>

                  </td>

                  {/* ACTIONS */}

                  <td className="relative px-5 py-4 text-right">

                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenu(
                          openMenu === document.id
                            ? null
                            : document.id
                        )
                      }
                      className="rounded-lg p-2 text-[#777777] transition hover:bg-[#F5F5F5] hover:text-[#C51F32]"
                    >
                      <MoreVertical size={18} />
                    </button>

                    {openMenu === document.id && (

                      <div className="absolute right-5 top-12 z-50 w-48 rounded-lg border border-[#E5E5E5] bg-white p-1.5 text-left shadow-xl">

                        {/* VIEW */}

                        <button
                          type="button"
                          onClick={() => {
                            setViewDocument(document);
                            setOpenMenu(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] hover:bg-[#F7F7F7]"
                        >
                          <Eye size={16} />
                          View Document
                        </button>

                        {/* EDIT */}

                        <button
                          type="button"
                          onClick={() =>
                            handleEditDocument(document)
                          }
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] hover:bg-[#F7F7F7]"
                        >
                          <Pencil size={16} />
                          Edit
                        </button>

                        {/* VERIFY */}

                        <button
                          type="button"
                          onClick={() =>
                            handleToggleVerification(
                              document.id
                            )
                          }
                          className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm ${
                            document.status === "Verified"
                              ? "text-orange-600 hover:bg-orange-50"
                              : "text-green-600 hover:bg-green-50"
                          }`}
                        >
                          <ShieldCheck size={16} />

                          {document.status === "Verified"
                            ? "Mark Pending"
                            : "Verify Document"}
                        </button>

                        {/* DELETE */}

                        <button
                          type="button"
                          onClick={() => {
                            setDeleteDocument(document);
                            setOpenMenu(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#C51F32] hover:bg-[#FDF1F3]"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>

                      </div>

                    )}

                  </td>

                </tr>

              ))}

              {filteredDocuments.length === 0 && (

                <tr>

                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center"
                  >

                    <FileText
                      size={35}
                      className="mx-auto mb-3 text-gray-300"
                    />

                    <p className="text-sm font-medium text-[#555555]">
                      No documents found
                    </p>

                    <p className="mt-1 text-xs text-[#999999]">
                      Try changing your search or filter.
                    </p>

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

        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 px-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseForm();
            }
          }}
        >

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl">

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-[#EEEEEE] px-6 py-4">

              <div>

                <h2 className="text-lg font-semibold text-[#111111]">
                  {editingDocument
                    ? "Edit Document"
                    : "Add Document"}
                </h2>

                <p className="mt-1 text-xs text-[#888888]">
                  {editingDocument
                    ? "Update employee document details."
                    : "Add a new employee document."}
                </p>

              </div>

              <button
                type="button"
                onClick={handleCloseForm}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={19} />
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSaveDocument}
              className="p-6"
            >

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* EMPLOYEE */}

                <div>

                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#777777]">
                    Employee Name
                    <span className="ml-1 text-[#C51F32]">
                      *
                    </span>
                  </label>

                  <input
                    type="text"
                    name="employee"
                    value={formData.employee}
                    onChange={handleFormChange}
                    placeholder="Enter employee name"
                    required
                    className="w-full rounded-lg border border-[#DDDDDD] px-3 py-2.5 text-sm text-[#333333] outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  />

                </div>

                {/* EMPLOYEE CODE */}

                <div>

                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#777777]">
                    Employee Code
                  </label>

                  <input
                    type="text"
                    name="employeeCode"
                    value={formData.employeeCode}
                    onChange={handleFormChange}
                    placeholder="Employee code"
                    className="w-full rounded-lg border border-[#DDDDDD] px-3 py-2.5 text-sm text-[#333333] outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  />

                </div>

                {/* DOCUMENT TYPE */}

                <div>

                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#777777]">
                    Document Type
                    <span className="ml-1 text-[#C51F32]">
                      *
                    </span>
                  </label>

                  <select
                    name="documentType"
                    value={formData.documentType}
                    onChange={handleFormChange}
                    required
                    className="w-full rounded-lg border border-[#DDDDDD] bg-white px-3 py-2.5 text-sm text-[#333333] outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  >

                    <option value="">
                      Select document type
                    </option>

                    {documentTypes.map((type) => (
                      <option
                        key={type}
                        value={type}
                      >
                        {type}
                      </option>
                    ))}

                  </select>

                </div>

                {/* DOCUMENT NUMBER */}

                <div>

                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#777777]">
                    Document Number
                    <span className="ml-1 text-[#C51F32]">
                      *
                    </span>
                  </label>

                  <input
                    type="text"
                    name="documentNumber"
                    value={formData.documentNumber}
                    onChange={handleFormChange}
                    placeholder="Enter document number"
                    required
                    className="w-full rounded-lg border border-[#DDDDDD] px-3 py-2.5 text-sm text-[#333333] outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  />

                </div>

                {/* ISSUE DATE */}

                <div>

                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#777777]">
                    Issue Date
                  </label>

                  <input
                    type="date"
                    name="issueDate"
                    value={formData.issueDate}
                    onChange={handleFormChange}
                    className="w-full rounded-lg border border-[#DDDDDD] px-3 py-2.5 text-sm text-[#333333] outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  />

                </div>

                {/* EXPIRY DATE */}

                <div>

                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#777777]">
                    Expiry Date
                  </label>

                  <input
                    type="date"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleFormChange}
                    className="w-full rounded-lg border border-[#DDDDDD] px-3 py-2.5 text-sm text-[#333333] outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  />

                </div>

                {/* FILE */}

                <div className="md:col-span-2">

                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#777777]">
                    Document File
                  </label>

                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="block w-full rounded-lg border border-[#DDDDDD] bg-white text-sm text-[#555555] file:mr-4 file:border-0 file:bg-[#FDF1F3] file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-[#C51F32] hover:file:bg-[#FBE7EA]"
                  />

                  {formData.fileName && (

                    <p className="mt-2 text-xs text-gray-500">
                      Selected: {formData.fileName}
                    </p>

                  )}

                </div>

              </div>

              {/* BUTTONS */}

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A91829]"
                >
                  {editingDocument
                    ? "Update Document"
                    : "Add Document"}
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

        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 px-4">

          <div className="w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-[#EEEEEE] px-6 py-4">

              <div>

                <h2 className="text-lg font-semibold text-[#111111]">
                  {viewDocument.documentType}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {viewDocument.employee} •{" "}
                  {viewDocument.employeeCode}
                </p>

              </div>

              <button
                type="button"
                onClick={() => setViewDocument(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={19} />
              </button>

            </div>

            <div className="p-6">

              <div className="flex min-h-[300px] flex-col items-center justify-center rounded-lg border border-dashed border-[#D9D9D9] bg-[#FAFAFA]">

                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#FDF1F3] text-[#C51F32]">
                  <FileText size={30} />
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#333333]">
                  {viewDocument.fileName ||
                    "No document file"}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Document preview
                </p>

                <span
                  className={`mt-3 rounded-full px-3 py-1 text-xs font-semibold ${
                    viewDocument.status === "Verified"
                      ? "bg-green-50 text-green-700"
                      : "bg-orange-50 text-orange-700"
                  }`}
                >
                  {viewDocument.status}
                </span>

              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">

                <DocumentDetail
                  label="Document Number"
                  value={viewDocument.documentNumber}
                />

                <DocumentDetail
                  label="Issue Date"
                  value={
                    viewDocument.issueDate
                      ? formatDisplayDate(
                          viewDocument.issueDate
                        )
                      : "Not provided"
                  }
                />

                <DocumentDetail
                  label="Expiry Date"
                  value={
                    viewDocument.expiryDate
                      ? formatDisplayDate(
                          viewDocument.expiryDate
                        )
                      : "No expiry"
                  }
                />

                <DocumentDetail
                  label="Employee"
                  value={viewDocument.employee}
                />

              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={() => setViewDocument(null)}
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleDownload(viewDocument)
                  }
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A91829]"
                >
                  <Download size={17} />
                  Download
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* =================================================
          DELETE MODAL
      ================================================= */}

      {deleteDocument && (

        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 px-4">

          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">

            <div className="flex items-start justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                <AlertTriangle size={22} />
              </div>

              <button
                type="button"
                onClick={() =>
                  setDeleteDocument(null)
                }
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={19} />
              </button>

            </div>

            <div className="mt-4">

              <h2 className="text-lg font-semibold text-[#111111]">
                Delete Document?
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">

                Are you sure you want to delete{" "}

                <span className="font-semibold text-gray-700">
                  {deleteDocument.documentType}
                </span>{" "}

                for{" "}

                <span className="font-semibold text-gray-700">
                  {deleteDocument.employee}
                </span>
                ?

              </p>

              <p className="mt-2 text-xs text-gray-400">
                This action cannot be undone.
              </p>

            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() =>
                  setDeleteDocument(null)
                }
                className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteDocument}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A91829]"
              >
                <Trash2 size={17} />
                Delete Document
              </button>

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
  label,
  value,
  icon,
  iconClass,
}) {
  return (
    <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-[#777777]">
            {label}
          </p>

          <p className="mt-2 text-2xl font-bold text-[#111111]">
            {value}
          </p>

        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-lg ${iconClass}`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}

// =====================================================
// DOCUMENT DETAIL
// =====================================================

function DocumentDetail({ label, value }) {
  return (
    <div className="rounded-lg border border-[#EEEEEE] bg-[#FAFAFA] p-3">

      <p className="text-xs font-medium uppercase tracking-wide text-[#999999]">
        {label}
      </p>

      <p className="mt-1 text-sm font-medium text-[#333333]">
        {value}
      </p>

    </div>
  );
}

// =====================================================
// DATE DISPLAY
// =====================================================

function formatDisplayDate(date) {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default EmployeeDocuments;