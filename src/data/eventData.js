// =====================================================
// EVENT DATA
// Temporary frontend storage.
// Later this can be replaced with backend API calls.
// =====================================================

export const STORAGE_KEY = "4u_solution_events";

// =====================================================
// BRANCHES
// =====================================================

export const branches = [
  {
    name: "Kochi",
    code: "KOC",
  },
  {
    name: "Calicut",
    code: "CLT",
  },
  {
    name: "Trivandrum",
    code: "TVM",
  },
  {
    name: "Kannur",
    code: "KNR",
  },
  {
    name: "Thrissur",
    code: "TSR",
  },
];

// =====================================================
// SHIFTS
// =====================================================

export const shifts = [
  "Morning",
  "Evening",
  "Night",
];

// =====================================================
// SUPERVISORS
//
// A supervisor belongs to a branch and a shift.
// Supervisor dropdown will be filtered using both.
// =====================================================

export const supervisors = [
  {
    id: 1,
    name: "Suresh Kumar",
    branch: "Kochi",
    shift: "Morning",
  },
  {
    id: 2,
    name: "Vishnu Raj",
    branch: "Kochi",
    shift: "Evening",
  },
  {
    id: 3,
    name: "Rajesh Menon",
    branch: "Kochi",
    shift: "Night",
  },

  {
    id: 4,
    name: "Rahul Kumar",
    branch: "Calicut",
    shift: "Morning",
  },
  {
    id: 5,
    name: "Vishnu Prasad",
    branch: "Calicut",
    shift: "Evening",
  },
  {
    id: 6,
    name: "Arun Raj",
    branch: "Calicut",
    shift: "Night",
  },

  {
    id: 7,
    name: "Akhil Das",
    branch: "Trivandrum",
    shift: "Morning",
  },
  {
    id: 8,
    name: "Nithin Kumar",
    branch: "Trivandrum",
    shift: "Evening",
  },
  {
    id: 9,
    name: "Sanjay Raj",
    branch: "Trivandrum",
    shift: "Night",
  },

  {
    id: 10,
    name: "Muhammed Shafi",
    branch: "Kannur",
    shift: "Morning",
  },
  {
    id: 11,
    name: "Jithin Raj",
    branch: "Kannur",
    shift: "Evening",
  },
  {
    id: 12,
    name: "Naveen Kumar",
    branch: "Kannur",
    shift: "Night",
  },

  {
    id: 13,
    name: "Anoop Kumar",
    branch: "Thrissur",
    shift: "Morning",
  },
  {
    id: 14,
    name: "Shyam Raj",
    branch: "Thrissur",
    shift: "Evening",
  },
  {
    id: 15,
    name: "Manu Prasad",
    branch: "Thrissur",
    shift: "Night",
  },
];

// =====================================================
// INITIAL EVENTS
// =====================================================

export const initialEvents = [
  {
    id: 1,
    code: "EVT-KOC-001",
    name: "Corporate Security Event",
    client: "ABC Industries",
    venue: "Grand Hyatt Kochi",
    branch: "Kochi",
    date: "2026-09-05",
    startTime: "09:00",
    endTime: "17:00",
    shift: "Morning",
    supervisor: "Suresh Kumar",
    employees: 15,
    assignedEmployees: 15,
    status: "Upcoming",
    description:
      "Security and manpower deployment for corporate event.",
  },

  {
    id: 2,
    code: "EVT-KOC-002",
    name: "Industrial Safety Event",
    client: "Kerala Industrial Corp",
    venue: "Infopark Campus",
    branch: "Kochi",
    date: "2026-09-10",
    startTime: "17:00",
    endTime: "23:00",
    shift: "Evening",
    supervisor: "Vishnu Raj",
    employees: 20,
    assignedEmployees: 18,
    status: "Upcoming",
    description:
      "Security deployment for industrial safety event.",
  },

  {
    id: 3,
    code: "EVT-CLT-001",
    name: "Annual Corporate Meet",
    client: "Malabar Enterprises",
    venue: "Hilton Calicut",
    branch: "Calicut",
    date: "2026-09-12",
    startTime: "09:00",
    endTime: "17:00",
    shift: "Morning",
    supervisor: "Rahul Kumar",
    employees: 12,
    assignedEmployees: 12,
    status: "Upcoming",
    description:
      "Security arrangements for annual corporate meeting.",
  },

  {
    id: 4,
    code: "EVT-TVM-001",
    name: "Government Facility Event",
    client: "Kerala Government",
    venue: "Government Secretariat",
    branch: "Trivandrum",
    date: "2026-08-25",
    startTime: "17:00",
    endTime: "23:00",
    shift: "Evening",
    supervisor: "Nithin Kumar",
    employees: 18,
    assignedEmployees: 18,
    status: "Completed",
    description:
      "Security and visitor management for government facility.",
  },

  {
    id: 5,
    code: "EVT-KNR-001",
    name: "Security Awareness Program",
    client: "North Kerala Industries",
    venue: "Kannur Trade Centre",
    branch: "Kannur",
    date: "2026-08-28",
    startTime: "23:00",
    endTime: "07:00",
    shift: "Night",
    supervisor: "Naveen Kumar",
    employees: 10,
    assignedEmployees: 10,
    status: "Ongoing",
    description:
      "Security awareness and night shift deployment.",
  },
];

// =====================================================
// GET EVENTS
// =====================================================

export const getEvents = () => {
  try {
    const storedEvents = localStorage.getItem(STORAGE_KEY);

    if (storedEvents) {
      return JSON.parse(storedEvents);
    }
  } catch (error) {
    console.error("Unable to read events:", error);
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(initialEvents)
  );

  return initialEvents;
};

// =====================================================
// SAVE EVENTS
// =====================================================

export const saveEvents = (events) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(events)
  );
};

// =====================================================
// GET BRANCH CODE
// =====================================================

export const getBranchCode = (branchName) => {
  const branch = branches.find(
    (item) => item.name === branchName
  );

  return branch?.code || "GEN";
};

// =====================================================
// GENERATE EVENT CODE
//
// Example:
// Kochi -> EVT-KOC-003
// Calicut -> EVT-CLT-002
// =====================================================

export const generateEventCode = (
  branchName,
  existingEvents
) => {
  const branchCode = getBranchCode(branchName);

  const branchEvents = existingEvents.filter(
    (event) => event.branch === branchName
  );

  let nextNumber = branchEvents.length + 1;

  let generatedCode = `EVT-${branchCode}-${String(
    nextNumber
  ).padStart(3, "0")}`;

  // Prevent duplicate codes if an event was deleted.
  while (
    existingEvents.some(
      (event) => event.code === generatedCode
    )
  ) {
    nextNumber += 1;

    generatedCode = `EVT-${branchCode}-${String(
      nextNumber
    ).padStart(3, "0")}`;
  }

  return generatedCode;
};

// =====================================================
// FORMAT DATE
// =====================================================

export const formatDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// =====================================================
// FORMAT TIME
// =====================================================

export const formatTime = (time) => {
  if (!time) return "";

  const [hours, minutes] = time.split(":");

  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};