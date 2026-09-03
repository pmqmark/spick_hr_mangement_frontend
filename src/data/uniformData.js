// src/data/uniformData.js

/*
|--------------------------------------------------------------------------
| STORAGE KEYS
|--------------------------------------------------------------------------
*/

export const STORAGE_KEYS = {
  stock: "4u_uniform_stock_v2",
  issues: "4u_uniform_issues_v2",
  returns: "4u_uniform_returns_v2",
  recoveries: "4u_uniform_recoveries_v2",
  employeeBalances: "4u_employee_uniform_balances_v2",
};
/*
|--------------------------------------------------------------------------
| EMPLOYEES
|--------------------------------------------------------------------------
*/

export const employees = [
  {
    id: 1,
    code: "KOC-SEC-26-001",
    name: "Arun Kumar",
    designation: "Security Staff",
    uniformCategory: "Security",
    branch: "Kochi",
    shirtSize: "M",
    pantSize: "32",
  },
  {
    id: 2,
    code: "KOC-SEC-26-002",
    name: "Rahul Das",
    designation: "Security Staff",
    uniformCategory: "Security",
    branch: "Kochi",
    shirtSize: "L",
    pantSize: "34",
  },
  {
    id: 3,
    code: "MAL-SEC-26-003",
    name: "Nithin Raj",
    designation: "Security Staff",
    uniformCategory: "Security",
    branch: "Malappuram",
    shirtSize: "M",
    pantSize: "32",
  },
  {
    id: 4,
    code: "KOC-CLN-26-004",
    name: "Shameer Ali",
    designation: "Cleaning Staff",
    uniformCategory: "Cleaning",
    branch: "Kochi",
    shirtSize: "L",
    pantSize: "34",
  },
  {
    id: 5,
    code: "KOC-CLN-26-005",
    name: "Jithin Jose",
    designation: "Cleaning Staff",
    uniformCategory: "Cleaning",
    branch: "Kochi",
    shirtSize: "M",
    pantSize: "32",
  },
];

/*
|--------------------------------------------------------------------------
| SIZES
|--------------------------------------------------------------------------
*/

export const shirtSizes = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
];

export const pantSizes = [
  "28",
  "30",
  "32",
  "34",
  "36",
  "38",
  "40",
];

/*
|--------------------------------------------------------------------------
| UNIFORM SETS
|--------------------------------------------------------------------------
*/

export const uniformSets = [
  {
    id: "SECURITY",
    name: "Security Uniform Set",
    category: "Security",
    description: "Complete standard security uniform",

    components: [
      {
        itemId: "SEC_SHIRT",
        itemName: "Security Shirt",
        category: "Shirt",
        sizeRequired: true,
      },
      {
        itemId: "SEC_PANT",
        itemName: "Security Pant",
        category: "Pant",
        sizeRequired: true,
      },
      {
        itemId: "SEC_CAP",
        itemName: "Security Cap",
        category: "Cap",
        sizeRequired: false,
        fixedSize: "Free Size",
      },
      {
        itemId: "SEC_BELT",
        itemName: "Security Belt",
        category: "Belt",
        sizeRequired: false,
        fixedSize: "Free Size",
      },
    ],
  },

  {
    id: "CLEANING",
    name: "Cleaning Staff Uniform Set",
    category: "Cleaning",
    description: "Complete cleaning staff uniform",

    components: [
      {
        itemId: "CLN_SHIRT",
        itemName: "Cleaning Shirt",
        category: "Shirt",
        sizeRequired: true,
      },
      {
        itemId: "CLN_PANT",
        itemName: "Cleaning Pant",
        category: "Pant",
        sizeRequired: true,
      },
      {
        itemId: "CLN_CAP",
        itemName: "Cleaning Cap",
        category: "Cap",
        sizeRequired: false,
        fixedSize: "Free Size",
      },
      {
        itemId: "CLN_BELT",
        itemName: "Cleaning Belt",
        category: "Belt",
        sizeRequired: false,
        fixedSize: "Free Size",
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| INITIAL STOCK
|--------------------------------------------------------------------------
|
| IMPORTANT:
|
| totalQuantity    = total quantity ever added to stock
| issuedQuantity   = CURRENTLY issued to employees
| returnedQuantity = cumulative good returns
| damagedQuantity  = CURRENT damaged/lost-from-stock quantity
|
| Available:
| total - issued - damaged
|
|--------------------------------------------------------------------------
*/

const initialStock = [
  {
    id: 1,
    itemId: "SEC_SHIRT",
    itemName: "Security Shirt",
    category: "Security",
    size: "M",
    totalQuantity: 50,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 10,
  },

  {
    id: 2,
    itemId: "SEC_SHIRT",
    itemName: "Security Shirt",
    category: "Security",
    size: "L",
    totalQuantity: 50,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 10,
  },

  {
    id: 3,
    itemId: "SEC_PANT",
    itemName: "Security Pant",
    category: "Security",
    size: "32",
    totalQuantity: 50,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 10,
  },

  {
    id: 4,
    itemId: "SEC_PANT",
    itemName: "Security Pant",
    category: "Security",
    size: "34",
    totalQuantity: 50,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 10,
  },

  {
    id: 5,
    itemId: "SEC_CAP",
    itemName: "Security Cap",
    category: "Security",
    size: "Free Size",
    totalQuantity: 50,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 10,
  },

  {
    id: 6,
    itemId: "SEC_BELT",
    itemName: "Security Belt",
    category: "Security",
    size: "Free Size",
    totalQuantity: 50,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 10,
  },

  {
    id: 7,
    itemId: "CLN_SHIRT",
    itemName: "Cleaning Shirt",
    category: "Cleaning",
    size: "M",
    totalQuantity: 30,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 5,
  },

  {
    id: 8,
    itemId: "CLN_SHIRT",
    itemName: "Cleaning Shirt",
    category: "Cleaning",
    size: "L",
    totalQuantity: 30,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 5,
  },

  {
    id: 9,
    itemId: "CLN_PANT",
    itemName: "Cleaning Pant",
    category: "Cleaning",
    size: "32",
    totalQuantity: 30,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 5,
  },

  {
    id: 10,
    itemId: "CLN_PANT",
    itemName: "Cleaning Pant",
    category: "Cleaning",
    size: "34",
    totalQuantity: 30,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 5,
  },

  {
    id: 11,
    itemId: "CLN_CAP",
    itemName: "Cleaning Cap",
    category: "Cleaning",
    size: "Free Size",
    totalQuantity: 30,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 5,
  },

  {
    id: 12,
    itemId: "CLN_BELT",
    itemName: "Cleaning Belt",
    category: "Cleaning",
    size: "Free Size",
    totalQuantity: 30,
    issuedQuantity: 0,
    returnedQuantity: 0,
    damagedQuantity: 0,
    minimumStock: 5,
  },
];

/*
|--------------------------------------------------------------------------
| RECOVERY PRICES
|--------------------------------------------------------------------------
*/

export const recoveryPrices = {
  SEC_SHIRT: 500,
  SEC_PANT: 500,
  SEC_CAP: 150,
  SEC_BELT: 150,

  CLN_SHIRT: 450,
  CLN_PANT: 450,
  CLN_CAP: 150,
  CLN_BELT: 150,
};

/*
|--------------------------------------------------------------------------
| STORAGE HELPERS
|--------------------------------------------------------------------------
*/

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);

    if (!value) {
      localStorage.setItem(
        key,
        JSON.stringify(fallback)
      );

      return fallback;
    }

    return JSON.parse(value);
  } catch (error) {
    console.error(
      `Unable to read ${key}`,
      error
    );

    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(
      key,
      JSON.stringify(value)
    );
  } catch (error) {
    console.error(
      `Unable to save ${key}`,
      error
    );
  }
};

/*
|--------------------------------------------------------------------------
| STOCK
|--------------------------------------------------------------------------
*/

export const getInitialStock = () =>
  readStorage(
    STORAGE_KEYS.stock,
    initialStock
  );

export const saveStock = (stock) =>
  writeStorage(
    STORAGE_KEYS.stock,
    stock
  );

/*
|--------------------------------------------------------------------------
| AVAILABLE STOCK
|--------------------------------------------------------------------------
*/

export const getAvailableStock = (item) => {
  if (!item) {
    return 0;
  }

  const total =
    Number(item.totalQuantity) || 0;

  const issued =
    Number(item.issuedQuantity) || 0;

  const damaged =
    Number(item.damagedQuantity) || 0;

  return Math.max(
    0,
    total - issued - damaged
  );
};

/*
|--------------------------------------------------------------------------
| FIND STOCK ITEM
|--------------------------------------------------------------------------
*/

export const findStockItem = (
  stock,
  itemId,
  size
) => {
  return stock.find(
    (item) =>
      item.itemId === itemId &&
      item.size === size
  );
};

/*
|--------------------------------------------------------------------------
| GET ITEM BY ID
|--------------------------------------------------------------------------
|
| Used by UniformRecovery.jsx
|
|--------------------------------------------------------------------------
*/

export const getItemById = (itemId) => {
  for (const uniformSet of uniformSets) {
    const component =
      uniformSet.components.find(
        (item) =>
          item.itemId === itemId
      );

    if (component) {
      return {
        ...component,
        recoveryPrice:
          Number(
            recoveryPrices[itemId]
          ) || 0,
      };
    }
  }

  return null;
};

/*
|--------------------------------------------------------------------------
| ADD STOCK
|--------------------------------------------------------------------------
*/
export const addStockItem = (
  stock,
  {
    itemId,
    itemName,
    category,
    size,
    quantity,
    minimumStock,
  }
) => {
  const qty = Number(quantity);

  if (!qty || qty <= 0) {
    return stock;
  }

  const existingIndex = stock.findIndex(
    (item) =>
      item.itemId === itemId &&
      item.size === size
  );

  /* -----------------------------------------------
     Existing item + size
     Increase total stock
  ------------------------------------------------ */
  if (existingIndex !== -1) {
    return stock.map((item, index) => {
      if (index !== existingIndex) {
        return item;
      }

      return {
        ...item,

        totalQuantity:
          Number(item.totalQuantity || 0) + qty,

        minimumStock:
          minimumStock !== undefined
            ? Number(minimumStock)
            : Number(item.minimumStock || 0),
      };
    });
  }

  /* -----------------------------------------------
     New item + size
  ------------------------------------------------ */
  return [
    ...stock,
    {
      id: Date.now(),
      itemId,
      itemName,
      category,
      size,

      totalQuantity: qty,

      issuedQuantity: 0,

      returnedQuantity: 0,

      damagedQuantity: 0,

      minimumStock:
        Number(minimumStock) || 5,
    },
  ];
};

/*
|--------------------------------------------------------------------------
| ISSUE STOCK
|--------------------------------------------------------------------------
|
| When uniform is issued:
|
| issuedQuantity + quantity
|
| This means Stock Management always shows
| the CURRENT quantity issued to employees.
|
|--------------------------------------------------------------------------
*/

export const updateStockForIssue = (
  stock,
  components
) => {
  return stock.map((stockItem) => {
    const component =
      components.find(
        (item) =>
          item.itemId ===
            stockItem.itemId &&
          item.size ===
            stockItem.size
      );

    if (!component) {
      return stockItem;
    }

    const quantity =
      Number(component.quantity) || 0;

    const available =
      getAvailableStock(stockItem);

    if (quantity > available) {
      return stockItem;
    }

    return {
      ...stockItem,

      issuedQuantity:
        Number(
          stockItem.issuedQuantity || 0
        ) + quantity,
    };
  });
};

/*
|--------------------------------------------------------------------------
| REVERSE ISSUE
|--------------------------------------------------------------------------
*/

export const reverseStockForIssue = (
  stock,
  components
) => {
  return stock.map((stockItem) => {
    const component =
      components.find(
        (item) =>
          item.itemId ===
            stockItem.itemId &&
          item.size ===
            stockItem.size
      );

    if (!component) {
      return stockItem;
    }

    const quantity =
      Number(component.quantity) || 0;

    return {
      ...stockItem,

      issuedQuantity: Math.max(
        0,
        Number(
          stockItem.issuedQuantity || 0
        ) - quantity
      ),
    };
  });
};

/*
|--------------------------------------------------------------------------
| RETURN STOCK
|--------------------------------------------------------------------------
|
| component:
|
| condition = Good
| condition = Damaged
| condition = Lost
|
|--------------------------------------------------------------------------
*/

export const updateStockForReturn = (
  stock,
  components
) => {
  return stock.map((stockItem) => {
    const component =
      components.find(
        (item) =>
          item.itemId ===
            stockItem.itemId &&
          item.size ===
            stockItem.size
      );

    if (!component) {
      return stockItem;
    }

    const quantity =
      Number(
        component.returnedQuantity
      ) || 0;

    if (quantity <= 0) {
      return stockItem;
    }

    const condition =
      component.condition || "Good";

    const currentIssued =
      Number(
        stockItem.issuedQuantity || 0
      );

    const currentReturned =
      Number(
        stockItem.returnedQuantity || 0
      );

    const currentDamaged =
      Number(
        stockItem.damagedQuantity || 0
      );

    /*
    | Good return
    */

    if (condition === "Good") {
      return {
        ...stockItem,

        issuedQuantity: Math.max(
          0,
          currentIssued - quantity
        ),

        returnedQuantity:
          currentReturned + quantity,
      };
    }

    /*
    | Damaged return
    */

    if (condition === "Damaged") {
      return {
        ...stockItem,

        issuedQuantity: Math.max(
          0,
          currentIssued - quantity
        ),

        damagedQuantity:
          currentDamaged + quantity,
      };
    }

    /*
    | Lost
    |
    | Lost items leave employee balance,
    | but are NOT added back to stock.
    */

    if (condition === "Lost") {
      return {
        ...stockItem,

        issuedQuantity: Math.max(
          0,
          currentIssued - quantity
        ),
      };
    }

    return stockItem;
  });
};

/*
|--------------------------------------------------------------------------
| REVERSE RETURN
|--------------------------------------------------------------------------
*/

export const reverseStockForReturn = (
  stock,
  components
) => {
  return stock.map((stockItem) => {
    const component =
      components.find(
        (item) =>
          item.itemId ===
            stockItem.itemId &&
          item.size ===
            stockItem.size
      );

    if (!component) {
      return stockItem;
    }

    const quantity =
      Number(
        component.returnedQuantity
      ) || 0;

    if (quantity <= 0) {
      return stockItem;
    }

    const condition =
      component.condition || "Good";

    const currentIssued =
      Number(
        stockItem.issuedQuantity || 0
      );

    const currentReturned =
      Number(
        stockItem.returnedQuantity || 0
      );

    const currentDamaged =
      Number(
        stockItem.damagedQuantity || 0
      );

    if (condition === "Good") {
      return {
        ...stockItem,

        issuedQuantity:
          currentIssued + quantity,

        returnedQuantity: Math.max(
          0,
          currentReturned - quantity
        ),
      };
    }

    if (condition === "Damaged") {
      return {
        ...stockItem,

        issuedQuantity:
          currentIssued + quantity,

        damagedQuantity: Math.max(
          0,
          currentDamaged - quantity
        ),
      };
    }

    if (condition === "Lost") {
      return {
        ...stockItem,

        issuedQuantity:
          currentIssued + quantity,
      };
    }

    return stockItem;
  });
};

/*
|--------------------------------------------------------------------------
| ISSUES
|--------------------------------------------------------------------------
*/

export const getIssues = () =>
  readStorage(
    STORAGE_KEYS.issues,
    []
  );

export const saveIssues = (
  issues
) =>
  writeStorage(
    STORAGE_KEYS.issues,
    issues
  );

/*
|--------------------------------------------------------------------------
| RETURNS
|--------------------------------------------------------------------------
*/

export const getReturns = () =>
  readStorage(
    STORAGE_KEYS.returns,
    []
  );

export const saveReturns = (
  returns
) =>
  writeStorage(
    STORAGE_KEYS.returns,
    returns
  );

/*
|--------------------------------------------------------------------------
| RECOVERIES
|--------------------------------------------------------------------------
*/

export const getRecoveries = () =>
  readStorage(
    STORAGE_KEYS.recoveries,
    []
  );

export const saveRecoveries = (
  recoveries
) =>
  writeStorage(
    STORAGE_KEYS.recoveries,
    recoveries
  );

/*
|--------------------------------------------------------------------------
| EMPLOYEE UNIFORM BALANCES
|--------------------------------------------------------------------------
*/

export const getEmployeeBalances =
  () =>
    readStorage(
      STORAGE_KEYS.employeeBalances,
      {}
    );

export const saveEmployeeBalances = (
  balances
) =>
  writeStorage(
    STORAGE_KEYS.employeeBalances,
    balances
  );

export const getEmployeeBalance = (
  employeeId
) => {
  const balances =
    getEmployeeBalances();

  return (
    balances[employeeId] || {}
  );
};

/*
|--------------------------------------------------------------------------
| ADD EMPLOYEE UNIFORM BALANCE
|--------------------------------------------------------------------------
*/

export const addEmployeeUniformBalance = (
  employeeId,
  components
) => {
  const balances =
    getEmployeeBalances();

  if (!balances[employeeId]) {
    balances[employeeId] = {};
  }

  components.forEach((component) => {
    const key = `${component.itemId}_${component.size}`;

    balances[employeeId][key] =
      Number(
        balances[employeeId][key] || 0
      ) +
      Number(
        component.quantity || 0
      );
  });

  saveEmployeeBalances(
    balances
  );

  return balances;
};

/*
|--------------------------------------------------------------------------
| REMOVE EMPLOYEE UNIFORM BALANCE
|--------------------------------------------------------------------------
*/

export const removeEmployeeUniformBalance =
  (
    employeeId,
    components
  ) => {
    const balances =
      getEmployeeBalances();

    if (!balances[employeeId]) {
      return balances;
    }

    components.forEach(
      (component) => {
        const key = `${component.itemId}_${component.size}`;

        balances[employeeId][key] =
          Math.max(
            0,
            Number(
              balances[employeeId][key] ||
                0
            ) -
              Number(
                component.quantity || 0
              )
          );
      }
    );

    saveEmployeeBalances(
      balances
    );

    return balances;
  };

/*
|--------------------------------------------------------------------------
| GET EMPLOYEE UNIFORMS
|--------------------------------------------------------------------------
*/

export const getEmployeeUniforms = (
  employee
) => {
  if (!employee) {
    return [];
  }

  const set =
    uniformSets.find(
      (item) =>
        item.category ===
        employee.uniformCategory
    );

  if (!set) {
    return [];
  }

  const balances =
    getEmployeeBalance(
      employee.id
    );

  return set.components.map(
    (component) => {
      let size;

      if (
        component.category ===
        "Shirt"
      ) {
        size = employee.shirtSize;
      } else if (
        component.category ===
        "Pant"
      ) {
        size = employee.pantSize;
      } else {
        size = component.fixedSize;
      }

      const key = `${component.itemId}_${size}`;

      return {
        ...component,

        size,

        quantity:
          Number(
            balances[key]
          ) || 0,
      };
    }
  );
};

/*
|--------------------------------------------------------------------------
| CLEAR ALL UNIFORM DATA
|--------------------------------------------------------------------------
*/

export const clearUniformData = () => {
  Object.values(
    STORAGE_KEYS
  ).forEach((key) => {
    localStorage.removeItem(key);
  });
};