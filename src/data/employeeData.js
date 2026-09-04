
const EMPLOYEES_KEY = "4u_employee_data";
const DOCUMENTS_KEY = "4u_employee_documents";
const ATTENDANCE_KEY = "4u_employee_attendance";
const WITHDRAWALS_KEY = "4u_employee_withdrawals";

/* ============================================================
   DEFAULT EMPLOYEES
============================================================ */

const defaultEmployees = [
  {
    id: 1,
    employeeCode: "KOC-SEC-26-001",
    name: "Arun Kumar",
    mobile: "9876543210",
    email: "arun.kumar@example.com",
    address: "Kochi, Kerala",
    dateOfBirth: "1998-05-15",
    gender: "Male",
    bloodGroup: "O+",

    joiningDate: "2026-08-10",
    department: "Security",
    designation: "Security Guard",
    branch: "Kochi",
    shift: "Morning Shift",
    salary: 18000,
    supervisor: "Rahul Raj",
    reportingManager: "Branch Manager - Kochi",
    clientVenue: "Lulu Mall Kochi",

    emergencyContact: {
      name: "Ramesh Kumar",
      relationship: "Father",
      mobile: "9876543200",
    },

    status: "Active",
  },

  {
    id: 2,
    employeeCode: "KOC-SEC-26-002",
    name: "Rahul Raj",
    mobile: "9876543211",
    email: "rahul.raj@example.com",
    address: "Kochi, Kerala",
    dateOfBirth: "1995-03-20",
    gender: "Male",
    bloodGroup: "A+",

    joiningDate: "2026-08-08",
    department: "Security",
    designation: "Security Supervisor",
    branch: "Kochi",
    shift: "Evening Shift",
    salary: 25000,
    supervisor: "Suresh Kumar",
    reportingManager: "Branch Manager - Kochi",
    clientVenue: "Infopark Kochi",

    emergencyContact: {
      name: "Anitha Raj",
      relationship: "Mother",
      mobile: "9876543201",
    },

    status: "Active",
  },

  {
    id: 3,
    employeeCode: "TSR-SEC-26-001",
    name: "Vishnu Prasad",
    mobile: "9876543212",
    email: "vishnu.prasad@example.com",
    address: "Thrissur, Kerala",
    dateOfBirth: "1997-01-12",
    gender: "Male",
    bloodGroup: "B+",

    joiningDate: "2026-08-05",
    department: "Security",
    designation: "Security Guard",
    branch: "Thrissur",
    shift: "Night Shift",
    salary: 18000,
    supervisor: "Rahul Raj",
    reportingManager: "Branch Manager - Thrissur",
    clientVenue: "Sobha City Thrissur",

    emergencyContact: {
      name: "Prasad Kumar",
      relationship: "Father",
      mobile: "9876543202",
    },

    status: "Active",
  },

  {
    id: 4,
    employeeCode: "CLT-SEC-26-001",
    name: "Suresh Kumar",
    mobile: "9876543213",
    email: "suresh.kumar@example.com",
    address: "Calicut, Kerala",
    dateOfBirth: "1996-10-10",
    gender: "Male",
    bloodGroup: "AB+",

    joiningDate: "2026-08-01",
    department: "Security",
    designation: "Security Guard",
    branch: "Calicut",
    shift: "Morning Shift",
    salary: 18000,
    supervisor: "Anil Raj",
    reportingManager: "Branch Manager - Kochi",
    clientVenue: "Lulu Mall Kochi",

    emergencyContact: {
      name: "Lakshmi Kumar",
      relationship: "Mother",
      mobile: "9876543203",
    },

    status: "Active",
  },

  {
    id: 5,
    employeeCode: "TVM-SEC-26-001",
    name: "Anil Raj",
    mobile: "9876543214",
    email: "anil.raj@example.com",
    address: "Trivandrum, Kerala",
    dateOfBirth: "1994-07-25",
    gender: "Male",
    bloodGroup: "O-",

    joiningDate: "2026-07-28",
    department: "Security",
    designation: "Security Guard",
    branch: "Trivandrum",
    shift: "Night Shift",
    salary: 18000,
    supervisor: "Rahul Raj",
    reportingManager: "Branch Manager - Thrissur",
    clientVenue: "Infopark Kochi",

    emergencyContact: {
      name: "Rajesh Kumar",
      relationship: "Brother",
      mobile: "9876543204",
    },

    status: "Inactive",
  },
];

/* ============================================================
   DEFAULT DOCUMENTS
============================================================ */

const defaultDocuments = [
  {
    id: 1,
    employeeId: 1,
    employeeName: "Arun Kumar",
    employeeCode: "KOC-SEC-26-001",
    documentType: "Aadhaar Card",
    documentNumber: "XXXX-XXXX-1234",
    issueDate: "2022-01-10",
    expiryDate: "",
    fileName: "arun-aadhaar.pdf",
    status: "Verified",
  },
  {
    id: 2,
    employeeId: 1,
    employeeName: "Arun Kumar",
    employeeCode: "KOC-SEC-26-001",
    documentType: "PAN Card",
    documentNumber: "ABCDE1234F",
    issueDate: "2022-02-15",
    expiryDate: "",
    fileName: "arun-pan.pdf",
    status: "Pending",
  },
  {
    id: 3,
    employeeId: 1,
    employeeName: "Arun Kumar",
    employeeCode: "KOC-SEC-26-001",
    documentType: "Passport Size Photo",
    documentNumber: "PHOTO-001",
    issueDate: "2026-08-10",
    expiryDate: "",
    fileName: "arun-kumar-photo.jpg",
    status: "Verified",
  },
  {
    id: 4,
    employeeId: 1,
    employeeName: "Arun Kumar",
    employeeCode: "KOC-SEC-26-001",
    documentType: "Police Verification",
    documentNumber: "PV-KOC-001",
    issueDate: "2026-08-01",
    expiryDate: "2027-08-01",
    fileName: "police-verification.pdf",
    status: "Pending",
  },

  {
    id: 5,
    employeeId: 2,
    employeeName: "Rahul Raj",
    employeeCode: "KOC-SEC-26-002",
    documentType: "Driving License",
    documentNumber: "KL123456789",
    issueDate: "2023-03-20",
    expiryDate: "2033-03-20",
    fileName: "rahul-driving-license.pdf",
    status: "Verified",
  },
  {
    id: 6,
    employeeId: 2,
    employeeName: "Rahul Raj",
    employeeCode: "KOC-SEC-26-002",
    documentType: "PAN Card",
    documentNumber: "RAHUL1234P",
    issueDate: "2022-05-10",
    expiryDate: "",
    fileName: "rahul-pan.pdf",
    status: "Verified",
  },

  {
    id: 7,
    employeeId: 3,
    employeeName: "Vishnu Prasad",
    employeeCode: "TSR-SEC-26-001",
    documentType: "Police Verification",
    documentNumber: "PV-TSR-2026-001",
    issueDate: "2026-08-01",
    expiryDate: "2027-08-01",
    fileName: "vishnu-police-verification.pdf",
    status: "Pending",
  },
  {
    id: 8,
    employeeId: 3,
    employeeName: "Vishnu Prasad",
    employeeCode: "TSR-SEC-26-001",
    documentType: "Aadhaar Card",
    documentNumber: "XXXX-XXXX-5678",
    issueDate: "2021-06-10",
    expiryDate: "",
    fileName: "vishnu-aadhaar.pdf",
    status: "Verified",
  },

  {
    id: 9,
    employeeId: 4,
    employeeName: "Suresh Kumar",
    employeeCode: "CLT-SEC-26-001",
    documentType: "Aadhaar Card",
    documentNumber: "XXXX-XXXX-6789",
    issueDate: "2021-05-05",
    expiryDate: "",
    fileName: "suresh-aadhaar.pdf",
    status: "Verified",
  },
  {
    id: 10,
    employeeId: 4,
    employeeName: "Suresh Kumar",
    employeeCode: "CLT-SEC-26-001",
    documentType: "PAN Card",
    documentNumber: "SURESH1234K",
    issueDate: "2021-06-12",
    expiryDate: "",
    fileName: "suresh-pan.pdf",
    status: "Verified",
  },

  {
    id: 11,
    employeeId: 5,
    employeeName: "Anil Raj",
    employeeCode: "TVM-SEC-26-001",
    documentType: "Aadhaar Card",
    documentNumber: "XXXX-XXXX-7890",
    issueDate: "2020-04-15",
    expiryDate: "",
    fileName: "anil-aadhaar.pdf",
    status: "Verified",
  },
  {
    id: 12,
    employeeId: 5,
    employeeName: "Anil Raj",
    employeeCode: "TVM-SEC-26-001",
    documentType: "Police Verification",
    documentNumber: "PV-TVM-2026-005",
    issueDate: "2026-07-25",
    expiryDate: "2027-07-25",
    fileName: "anil-police-verification.pdf",
    status: "Pending",
  },
];

/* ============================================================
   DEFAULT ATTENDANCE
============================================================ */

const defaultAttendance = [
  {
    id: 1,
    employeeId: 1,
    date: "2026-09-01",
    checkIn: "08:55 AM",
    checkOut: "05:05 PM",
    status: "Present",
    location: "Lulu Mall Kochi",
    workingHours: "8h 10m",
  },
  {
    id: 2,
    employeeId: 1,
    date: "2026-09-02",
    checkIn: "08:58 AM",
    checkOut: "05:02 PM",
    status: "Present",
    location: "Lulu Mall Kochi",
    workingHours: "8h 04m",
  },
  {
    id: 3,
    employeeId: 1,
    date: "2026-09-03",
    checkIn: "09:18 AM",
    checkOut: "05:10 PM",
    status: "Late",
    location: "Lulu Mall Kochi",
    workingHours: "7h 52m",
  },
  {
    id: 4,
    employeeId: 1,
    date: "2026-09-04",
    checkIn: "08:57 AM",
    checkOut: "05:01 PM",
    status: "Present",
    location: "Lulu Mall Kochi",
    workingHours: "8h 04m",
  },

  {
    id: 5,
    employeeId: 2,
    date: "2026-09-01",
    checkIn: "02:55 PM",
    checkOut: "11:00 PM",
    status: "Present",
    location: "Infopark Kochi",
    workingHours: "8h 05m",
  },
  {
    id: 6,
    employeeId: 2,
    date: "2026-09-02",
    checkIn: "02:58 PM",
    checkOut: "11:02 PM",
    status: "Present",
    location: "Infopark Kochi",
    workingHours: "8h 04m",
  },
  {
    id: 7,
    employeeId: 2,
    date: "2026-09-03",
    checkIn: "03:15 PM",
    checkOut: "11:00 PM",
    status: "Late",
    location: "Infopark Kochi",
    workingHours: "7h 45m",
  },

  {
    id: 8,
    employeeId: 3,
    date: "2026-09-01",
    checkIn: "09:00 PM",
    checkOut: "05:00 AM",
    status: "Present",
    location: "Sobha City Thrissur",
    workingHours: "8h 00m",
  },
  {
    id: 9,
    employeeId: 3,
    date: "2026-09-02",
    checkIn: "08:55 PM",
    checkOut: "05:02 AM",
    status: "Present",
    location: "Sobha City Thrissur",
    workingHours: "8h 07m",
  },
  {
    id: 10,
    employeeId: 3,
    date: "2026-09-03",
    checkIn: "-",
    checkOut: "-",
    status: "Absent",
    location: "Sobha City Thrissur",
    workingHours: "0h",
  },

  {
    id: 11,
    employeeId: 4,
    date: "2026-09-01",
    checkIn: "08:57 AM",
    checkOut: "05:00 PM",
    status: "Present",
    location: "Lulu Mall Kochi",
    workingHours: "8h 03m",
  },
  {
    id: 12,
    employeeId: 4,
    date: "2026-09-02",
    checkIn: "09:20 AM",
    checkOut: "05:05 PM",
    status: "Late",
    location: "Lulu Mall Kochi",
    workingHours: "7h 45m",
  },

  {
    id: 13,
    employeeId: 5,
    date: "2026-09-01",
    checkIn: "09:00 PM",
    checkOut: "05:00 AM",
    status: "Present",
    location: "Infopark Kochi",
    workingHours: "8h 00m",
  },
  {
    id: 14,
    employeeId: 5,
    date: "2026-09-02",
    checkIn: "-",
    checkOut: "-",
    status: "Absent",
    location: "Infopark Kochi",
    workingHours: "0h",
  },
];

/* ============================================================
   DEFAULT WITHDRAWALS
============================================================ */

const defaultWithdrawals = [
  {
    id: 1,
    employeeId: 1,
    employeeName: "Arun Kumar",
    employeeCode: "KOC-SEC-26-001",
    branch: "Kochi",
    withdrawalDate: "25 Aug 2026",
    reason: "Resignation",
    remarks: "Personal reasons",
    status: "Pending",
  },
  {
    id: 2,
    employeeId: 2,
    employeeName: "Rahul Raj",
    employeeCode: "KOC-SEC-26-002",
    branch: "Kochi",
    withdrawalDate: "20 Aug 2026",
    reason: "Resignation",
    remarks: "Better opportunity",
    status: "Approved",
  },
  {
    id: 3,
    employeeId: 3,
    employeeName: "Vishnu Prasad",
    employeeCode: "TSR-SEC-26-001",
    branch: "Thrissur",
    withdrawalDate: "18 Aug 2026",
    reason: "Termination",
    remarks: "Policy violation",
    status: "Approved",
  },
  {
    id: 4,
    employeeId: 4,
    employeeName: "Suresh Kumar",
    employeeCode: "CLT-SEC-26-001",
    branch: "Calicut",
    withdrawalDate: "15 Aug 2026",
    reason: "Resignation",
    remarks: "Personal reasons",
    status: "Rejected",
  },
];

/* ============================================================
   STORAGE HELPERS
============================================================ */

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
   EMPLOYEE FUNCTIONS
============================================================ */

export const getEmployees = () => {
  return readStorage(EMPLOYEES_KEY, defaultEmployees);
};

export const getEmployeeById = (id) => {
  const employees = getEmployees();

  return employees.find(
    (employee) => Number(employee.id) === Number(id)
  );
};

export const addEmployee = (employee) => {
  const employees = getEmployees();

  const newEmployee = {
    ...employee,
    id: Date.now(),
    status: employee.status || "Active",
  };

  const updatedEmployees = [...employees, newEmployee];

  writeStorage(EMPLOYEES_KEY, updatedEmployees);

  return newEmployee;
};

export const updateEmployee = (id, updatedData) => {
  const employees = getEmployees();

  const updatedEmployees = employees.map((employee) =>
    Number(employee.id) === Number(id)
      ? {
          ...employee,
          ...updatedData,
          id: employee.id,
        }
      : employee
  );

  writeStorage(EMPLOYEES_KEY, updatedEmployees);

  /*
    Also update employee information inside documents
    and withdrawals so names/codes remain synchronized.
  */

  const updatedEmployee = updatedEmployees.find(
    (employee) => Number(employee.id) === Number(id)
  );

  if (updatedEmployee) {
    const documents = getDocuments();

    const updatedDocuments = documents.map((document) =>
      Number(document.employeeId) === Number(id)
        ? {
            ...document,
            employeeName: updatedEmployee.name,
            employeeCode: updatedEmployee.employeeCode,
          }
        : document
    );

    writeStorage(DOCUMENTS_KEY, updatedDocuments);

    const withdrawals = getWithdrawals();

    const updatedWithdrawals = withdrawals.map((withdrawal) =>
      Number(withdrawal.employeeId) === Number(id)
        ? {
            ...withdrawal,
            employeeName: updatedEmployee.name,
            employeeCode: updatedEmployee.employeeCode,
            branch: updatedEmployee.branch,
          }
        : withdrawal
    );

    writeStorage(WITHDRAWALS_KEY, updatedWithdrawals);
  }

  return updatedEmployee;
};

export const deleteEmployee = (id) => {
  const employees = getEmployees();

  const updatedEmployees = employees.filter(
    (employee) => Number(employee.id) !== Number(id)
  );

  writeStorage(EMPLOYEES_KEY, updatedEmployees);

  return updatedEmployees;
};

/* ============================================================
   DOCUMENT FUNCTIONS
============================================================ */

export const getDocuments = () => {
  return readStorage(DOCUMENTS_KEY, defaultDocuments);
};

export const getEmployeeDocuments = (employeeId) => {
  return getDocuments().filter(
    (document) =>
      Number(document.employeeId) === Number(employeeId)
  );
};

export const addDocument = (document) => {
  const documents = getDocuments();

  const newDocument = {
    ...document,
    id: Date.now(),
  };

  const updatedDocuments = [...documents, newDocument];

  writeStorage(DOCUMENTS_KEY, updatedDocuments);

  return newDocument;
};

export const updateDocument = (id, updatedData) => {
  const documents = getDocuments();

  const updatedDocuments = documents.map((document) =>
    Number(document.id) === Number(id)
      ? {
          ...document,
          ...updatedData,
          id: document.id,
        }
      : document
  );

  writeStorage(DOCUMENTS_KEY, updatedDocuments);

  return updatedDocuments.find(
    (document) => Number(document.id) === Number(id)
  );
};

export const deleteDocument = (id) => {
  const documents = getDocuments();

  const updatedDocuments = documents.filter(
    (document) => Number(document.id) !== Number(id)
  );

  writeStorage(DOCUMENTS_KEY, updatedDocuments);

  return updatedDocuments;
};

/* ============================================================
   ATTENDANCE FUNCTIONS
============================================================ */

export const getAttendance = () => {
  return readStorage(ATTENDANCE_KEY, defaultAttendance);
};

export const getEmployeeAttendance = (employeeId) => {
  return getAttendance().filter(
    (attendance) =>
      Number(attendance.employeeId) === Number(employeeId)
  );
};

export const addAttendance = (attendance) => {
  const records = getAttendance();

  const newRecord = {
    ...attendance,
    id: Date.now(),
  };

  const updatedRecords = [...records, newRecord];

  writeStorage(ATTENDANCE_KEY, updatedRecords);

  return newRecord;
};

export const updateAttendance = (id, updatedData) => {
  const records = getAttendance();

  const updatedRecords = records.map((record) =>
    Number(record.id) === Number(id)
      ? {
          ...record,
          ...updatedData,
          id: record.id,
        }
      : record
  );

  writeStorage(ATTENDANCE_KEY, updatedRecords);

  return updatedRecords.find(
    (record) => Number(record.id) === Number(id)
  );
};

/* ============================================================
   WITHDRAWAL FUNCTIONS
============================================================ */

export const getWithdrawals = () => {
  return readStorage(WITHDRAWALS_KEY, defaultWithdrawals);
};

export const getEmployeeWithdrawals = (employeeId) => {
  return getWithdrawals().filter(
    (withdrawal) =>
      Number(withdrawal.employeeId) === Number(employeeId)
  );
};

export const addWithdrawal = (withdrawal) => {
  const withdrawals = getWithdrawals();

  const newWithdrawal = {
    ...withdrawal,
    id: Date.now(),
  };

  const updatedWithdrawals = [
    ...withdrawals,
    newWithdrawal,
  ];

  writeStorage(WITHDRAWALS_KEY, updatedWithdrawals);

  return newWithdrawal;
};

export const updateWithdrawal = (id, updatedData) => {
  const withdrawals = getWithdrawals();

  const updatedWithdrawals = withdrawals.map((withdrawal) =>
    Number(withdrawal.id) === Number(id)
      ? {
          ...withdrawal,
          ...updatedData,
          id: withdrawal.id,
        }
      : withdrawal
  );

  writeStorage(WITHDRAWALS_KEY, updatedWithdrawals);

  return updatedWithdrawals.find(
    (withdrawal) =>
      Number(withdrawal.id) === Number(id)
  );
};

export const deleteWithdrawal = (id) => {
  const withdrawals = getWithdrawals();

  const updatedWithdrawals = withdrawals.filter(
    (withdrawal) =>
      Number(withdrawal.id) !== Number(id)
  );

  writeStorage(WITHDRAWALS_KEY, updatedWithdrawals);

  return updatedWithdrawals;
};

/* ============================================================
   RESET FUNCTION
============================================================ */

export const resetEmployeeData = () => {
  if (!isBrowser) return;

  localStorage.setItem(
    EMPLOYEES_KEY,
    JSON.stringify(defaultEmployees)
  );

  localStorage.setItem(
    DOCUMENTS_KEY,
    JSON.stringify(defaultDocuments)
  );

  localStorage.setItem(
    ATTENDANCE_KEY,
    JSON.stringify(defaultAttendance)
  );

  localStorage.setItem(
    WITHDRAWALS_KEY,
    JSON.stringify(defaultWithdrawals)
  );
};

/*
  These exports keep compatibility with code that may still
  import employeeData / employeeDocuments / etc.
*/

export const employeeData = defaultEmployees;
export const employeeDocuments = defaultDocuments;
export const employeeAttendance = defaultAttendance;
export const employeeWithdrawals = defaultWithdrawals;

