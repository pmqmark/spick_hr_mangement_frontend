// src/data/employeeApprovalData.js

import {
  getEmployees,
  addEmployee,
  getDocuments,
  addDocument,
} from "./employeeData";

/* ============================================================
   STORAGE
============================================================ */

const APPROVAL_REQUESTS_KEY = "4u_employee_approval_requests";

const isBrowser = typeof window !== "undefined";

const readStorage = (key, fallback) => {
  if (!isBrowser) return fallback;

  try {
    const stored = localStorage.getItem(key);

    if (!stored) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }

    return JSON.parse(stored);
  } catch (error) {
    console.error(`Failed to read ${key}:`, error);
    return fallback;
  }
};

const writeStorage = (key, data) => {
  if (!isBrowser) return;

  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Failed to save ${key}:`, error);
  }
};

/* ============================================================
   SAMPLE DOCUMENTS
============================================================ */

const createSampleDocuments = (requestId) => [
  {
    id: `${requestId}-doc-1`,
    requestDocumentId: `${requestId}-doc-1`,
    approvalRequestId: requestId,
    documentType: "Aadhaar Card",
    documentName: "aadhaar-card.pdf",
    fileName: "aadhaar-card.pdf",
    status: "Pending",
    submittedDate: "2026-09-03",
  },
  {
    id: `${requestId}-doc-2`,
    requestDocumentId: `${requestId}-doc-2`,
    approvalRequestId: requestId,
    documentType: "PAN Card",
    documentName: "pan-card.pdf",
    fileName: "pan-card.pdf",
    status: "Pending",
    submittedDate: "2026-09-03",
  },
  {
    id: `${requestId}-doc-3`,
    requestDocumentId: `${requestId}-doc-3`,
    approvalRequestId: requestId,
    documentType: "Passport Size Photo",
    documentName: "passport-photo.jpg",
    fileName: "passport-photo.jpg",
    status: "Pending",
    submittedDate: "2026-09-03",
  },
  {
    id: `${requestId}-doc-4`,
    requestDocumentId: `${requestId}-doc-4`,
    approvalRequestId: requestId,
    documentType: "Police Verification",
    documentName: "police-verification.pdf",
    fileName: "police-verification.pdf",
    status: "Pending",
    submittedDate: "2026-09-03",
  },
];

/* ============================================================
   DEFAULT APPROVAL REQUESTS
============================================================ */

const defaultApprovalRequests = [
  {
    id: 1001,

    name: "Nithin Joseph",
    mobile: "9847123456",
    email: "nithin.joseph@example.com",
    address: "Edappally, Kochi, Kerala",
    dateOfBirth: "1999-02-18",
    gender: "Male",
    bloodGroup: "B+",

    joiningDate: "2026-09-05",

    department: "Security",
    designation: "Security Guard",
    branch: "Kochi",
    shift: "Morning Shift",
    salary: 18000,

    supervisor: "Rahul Raj",
    reportingManager: "Branch Manager - Kochi",
    clientVenue: "Lulu Mall Kochi",

    emergencyContact: {
      name: "Joseph Mathew",
      relationship: "Father",
      mobile: "9847123000",
    },

    submittedDate: "2026-09-03",

    status: "Pending",

    rejectionReason: "",

    approvedDate: "",
    rejectedDate: "",

    documents: createSampleDocuments(1001),
  },

  {
    id: 1002,

    name: "Akhil Thomas",
    mobile: "9876543123",
    email: "akhil.thomas@example.com",
    address: "Kakkanad, Kochi, Kerala",
    dateOfBirth: "1998-11-12",
    gender: "Male",
    bloodGroup: "O+",

    joiningDate: "2026-09-07",

    department: "Security",
    designation: "Security Guard",
    branch: "Kochi",
    shift: "Night Shift",
    salary: 18000,

    supervisor: "Rahul Raj",
    reportingManager: "Branch Manager - Kochi",
    clientVenue: "Lulu Mall Kochi",

    emergencyContact: {
      name: "Thomas George",
      relationship: "Father",
      mobile: "9876543000",
    },

    submittedDate: "2026-09-02",

    status: "Rejected",

    rejectionReason: "Required verification document was not valid.",

    approvedDate: "",
    rejectedDate: "2026-09-03",

    documents: [
      ...createSampleDocuments(1002),
      {
        id: "1002-doc-5",
        requestDocumentId: "1002-doc-5",
        approvalRequestId: 1002,
        documentType: "Driving License",
        documentName: "driving-license.pdf",
        fileName: "driving-license.pdf",
        status: "Pending",
        submittedDate: "2026-09-02",
      },
    ],
  },
];

/* ============================================================
   APPROVAL REQUEST FUNCTIONS
============================================================ */

/**
 * Get all employee approval requests.
 */
export const getEmployeeApprovalRequests = () => {
  return readStorage(
    APPROVAL_REQUESTS_KEY,
    defaultApprovalRequests
  );
};

/**
 * Get one approval request by ID.
 */
export const getEmployeeApprovalRequestById = (id) => {
  const requests = getEmployeeApprovalRequests();

  return requests.find(
    (request) => Number(request.id) === Number(id)
  );
};

/**
 * Add a new approval request.
 *
 * This will be used later when the public employee
 * application form is connected.
 */
export const addEmployeeApprovalRequest = (request) => {
  const requests = getEmployeeApprovalRequests();

  const newRequest = {
    ...request,
    id: Date.now(),
    status: "Pending",
    submittedDate:
      request.submittedDate ||
      new Date().toISOString().split("T")[0],
    rejectionReason: "",
    approvedDate: "",
    rejectedDate: "",
    documents: request.documents || [],
  };

  const updatedRequests = [...requests, newRequest];

  writeStorage(APPROVAL_REQUESTS_KEY, updatedRequests);

  return newRequest;
};

/**
 * Update an approval request.
 */
export const updateEmployeeApprovalRequest = (
  id,
  updatedData
) => {
  const requests = getEmployeeApprovalRequests();

  const updatedRequests = requests.map((request) =>
    Number(request.id) === Number(id)
      ? {
          ...request,
          ...updatedData,
          id: request.id,
        }
      : request
  );

  writeStorage(APPROVAL_REQUESTS_KEY, updatedRequests);

  return updatedRequests.find(
    (request) => Number(request.id) === Number(id)
  );
};

/* ============================================================
   EMPLOYEE CODE GENERATOR
============================================================ */

const branchCodeMap = {
  Kochi: "KOC",
  Thrissur: "TSR",
  Calicut: "CLT",
  Trivandrum: "TVM",
  Kannur: "KNR",
};

const getNextEmployeeCode = (branch, employees) => {
  const prefix = branchCodeMap[branch] || "EMP";

  const matchingEmployees = employees.filter(
    (employee) => employee.branch === branch
  );

  const numbers = matchingEmployees.map((employee) => {
    const match = employee.employeeCode?.match(
      /-(\d{3})$/
    );

    return match ? Number(match[1]) : 0;
  });

  const nextNumber =
    Math.max(0, ...numbers) + 1;

  return `${prefix}-SEC-26-${String(nextNumber).padStart(
    3,
    "0"
  )}`;
};

/* ============================================================
   APPROVE REQUEST
============================================================ */

/**
 * Approve an employee approval request.
 *
 * This does TWO things:
 *
 * 1. Adds employee to 4u_employee_data
 * 2. Adds submitted documents to 4u_employee_documents
 *
 * The documents are connected to the newly created
 * employee using the new employee ID.
 */
export const approveEmployeeApprovalRequest = (id) => {
  const requests = getEmployeeApprovalRequests();

  const request = requests.find(
    (item) => Number(item.id) === Number(id)
  );

  if (!request) {
    return {
      success: false,
      message: "Approval request not found.",
    };
  }

  if (request.status !== "Pending") {
    return {
      success: false,
      message: "This request has already been processed.",
    };
  }

  /* ----------------------------------------------------------
     GET EXISTING EMPLOYEES
  ---------------------------------------------------------- */

  const employees = getEmployees();

  /* ----------------------------------------------------------
     GENERATE EMPLOYEE CODE
  ---------------------------------------------------------- */

  const employeeCode = getNextEmployeeCode(
    request.branch,
    employees
  );

  /* ----------------------------------------------------------
     CREATE EMPLOYEE
  ---------------------------------------------------------- */

  const newEmployee = addEmployee({
    employeeCode,

    name: request.name,
    mobile: request.mobile,
    email: request.email,
    address: request.address,

    dateOfBirth: request.dateOfBirth,
    gender: request.gender,
    bloodGroup: request.bloodGroup,

    joiningDate: request.joiningDate,

    department: request.department,
    designation: request.designation,
    branch: request.branch,
    shift: request.shift,
    salary: request.salary,

    supervisor: request.supervisor,
    reportingManager: request.reportingManager,
    clientVenue: request.clientVenue,

    emergencyContact:
      request.emergencyContact || {
        name: "",
        relationship: "",
        mobile: "",
      },

    status: "Active",
  });

  /* ----------------------------------------------------------
     ADD SUBMITTED DOCUMENTS TO EMPLOYEE DOCUMENTS
  ---------------------------------------------------------- */

  const submittedDocuments =
    Array.isArray(request.documents)
      ? request.documents
      : [];

  const existingDocuments = getDocuments();

  submittedDocuments.forEach((document) => {
    /*
     * Avoid creating duplicate documents if approval
     * somehow gets triggered more than once.
     */
    const alreadyAdded = existingDocuments.some(
      (existingDocument) =>
        existingDocument.approvalRequestId === request.id &&
        Number(existingDocument.employeeId) ===
          Number(newEmployee.id)
    );

    if (alreadyAdded) {
      return;
    }

    addDocument({
      employeeId: newEmployee.id,

      employeeName: newEmployee.name,
      employeeCode: newEmployee.employeeCode,

      documentType:
        document.documentType ||
        document.type ||
        "Other",

      documentName:
        document.documentName ||
        document.fileName ||
        "",

      fileName:
        document.fileName ||
        document.documentName ||
        "",

      /*
       * Keep the original approval request ID so we know
       * where the document came from.
       */
      approvalRequestId: request.id,

      /*
       * Keep the original submitted document ID.
       */
      requestDocumentId:
        document.requestDocumentId ||
        document.id ||
        null,

      status: document.status || "Pending",

      submittedDate:
        document.submittedDate ||
        request.submittedDate ||
        new Date().toISOString().split("T")[0],
    });
  });

  /* ----------------------------------------------------------
     UPDATE APPROVAL REQUEST
  ---------------------------------------------------------- */

  const updatedRequest =
    updateEmployeeApprovalRequest(id, {
      status: "Approved",
      employeeId: newEmployee.id,
      employeeCode: newEmployee.employeeCode,
      approvedDate:
        new Date().toISOString().split("T")[0],
    });

  return {
    success: true,
    request: updatedRequest,
    employee: newEmployee,
    documents: submittedDocuments,
  };
};

/* ============================================================
   REJECT REQUEST
============================================================ */

export const rejectEmployeeApprovalRequest = (
  id,
  rejectionReason = ""
) => {
  const request =
    getEmployeeApprovalRequestById(id);

  if (!request) {
    return {
      success: false,
      message: "Approval request not found.",
    };
  }

  if (request.status !== "Pending") {
    return {
      success: false,
      message: "This request has already been processed.",
    };
  }

  const updatedRequest =
    updateEmployeeApprovalRequest(id, {
      status: "Rejected",
      rejectionReason,
      rejectedDate:
        new Date().toISOString().split("T")[0],
    });

  return {
    success: true,
    request: updatedRequest,
  };
};

/* ============================================================
   RESET APPROVAL REQUEST DATA
============================================================ */

export const resetEmployeeApprovalRequests = () => {
  writeStorage(
    APPROVAL_REQUESTS_KEY,
    defaultApprovalRequests
  );

  return defaultApprovalRequests;
};

/* ============================================================
   COMPATIBILITY EXPORT
============================================================ */

export const employeeApprovalRequests =
  defaultApprovalRequests;