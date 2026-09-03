import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  PackageCheck,
  Search,
  Plus,
  X,
  Eye,
  Trash2,
  Calendar,
  User,
  Package,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  getIssues,
  getReturns,
  getInitialStock,
  saveReturns,
  saveStock,
  updateStockForReturn,
} from "../../data/uniformData";

function UniformReturn() {
  const [issues] = useState(getIssues);

  const [returnRecords, setReturnRecords] =
    useState(getReturns);

  const [stock, setStock] = useState(
    getInitialStock
  );

  const [showModal, setShowModal] =
    useState(false);

  const [viewRecord, setViewRecord] =
    useState(null);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [formData, setFormData] =
    useState({
      issueId: "",
      returnDate:
        new Date()
          .toISOString()
          .split("T")[0],
      notes: "",
      components: [],
    });

  useEffect(() => {
    saveReturns(returnRecords);
  }, [returnRecords]);

  useEffect(() => {
    saveStock(stock);
  }, [stock]);

  const availableIssues = useMemo(() => {
    return issues.filter(
      (issue) => {
        if (issue.status !== "Issued") {
          return false;
        }

        const returnedForIssue =
          returnRecords
            .filter(
              (record) =>
                record.issueId ===
                issue.id
            )
            .reduce(
              (total, record) =>
                total +
                record.components.reduce(
                  (sum, component) =>
                    sum +
                    Number(
                      component.returnedQuantity ||
                        0
                    ),
                  0
                ),
              0
            );

        const issuedTotal =
          issue.components.reduce(
            (sum, component) =>
              sum +
              Number(component.quantity),
            0
          );

        return (
          returnedForIssue <
          issuedTotal
        );
      }
    );
  }, [issues, returnRecords]);

  const selectedIssue = issues.find(
    (issue) =>
      issue.id ===
      Number(formData.issueId)
  );

  const initializeComponents = (
    issue
  ) => {
    if (!issue) {
      return [];
    }

    return issue.components.map(
      (component) => {
        const alreadyReturned =
          returnRecords
            .filter(
              (record) =>
                record.issueId ===
                issue.id
            )
            .reduce(
              (sum, record) => {
                const found =
                  record.components.find(
                    (item) =>
                      item.itemId ===
                      component.itemId &&
                      item.size ===
                        component.size
                  );

                return (
                  sum +
                  Number(
                    found?.returnedQuantity ||
                      0
                  )
                );
              },
              0
            );

        const remaining = Math.max(
          0,
          Number(component.quantity) -
            alreadyReturned
        );

        return {
          itemId: component.itemId,
          itemName: component.itemName,
          size: component.size,
          issuedQuantity:
            Number(component.quantity),
          remainingQuantity:
            remaining,
          returnedQuantity: 0,
          condition: "Good",
        };
      }
    );
  };

  const handleIssueChange = (value) => {
    const issue = issues.find(
      (item) =>
        item.id === Number(value)
    );

    setFormData((prev) => ({
      ...prev,
      issueId: value,
      components:
        initializeComponents(issue),
    }));
  };

  const updateComponent = (
    itemId,
    field,
    value
  ) => {
    setFormData((prev) => ({
      ...prev,
      components:
        prev.components.map(
          (component) =>
            component.itemId === itemId
              ? {
                  ...component,
                  [field]:
                    value,
                }
              : component
        ),
    }));
  };

  const resetForm = () => {
    setFormData({
      issueId: "",
      returnDate:
        new Date()
          .toISOString()
          .split("T")[0],
      notes: "",
      components: [],
    });
  };

  const handleAdd = () => {
    resetForm();
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedIssue) {
      alert("Please select an issue.");
      return;
    }

    const validComponents =
      formData.components.filter(
        (component) =>
          Number(
            component.returnedQuantity
          ) > 0
      );

    if (!validComponents.length) {
      alert(
        "Enter at least one returned quantity."
      );
      return;
    }

    for (const component of validComponents) {
      if (
        Number(
          component.returnedQuantity
        ) >
        Number(
          component.remainingQuantity
        )
      ) {
        alert(
          `${component.itemName}: maximum return quantity is ${component.remainingQuantity}.`
        );
        return;
      }
    }

    const newRecord = {
      id: Date.now(),
      issueId: selectedIssue.id,
      employeeId:
        selectedIssue.employeeId,
      employeeCode:
        selectedIssue.employeeCode,
      employeeName:
        selectedIssue.employeeName,
      setId: selectedIssue.setId,
      setName: selectedIssue.setName,
      returnDate:
        formData.returnDate,
      components:
        validComponents.map(
          (component) => ({
            itemId:
              component.itemId,
            itemName:
              component.itemName,
            size:
              component.size,
            issuedQuantity:
              component.issuedQuantity,
            returnedQuantity:
              Number(
                component.returnedQuantity
              ),
            condition:
              component.condition,
          })
        ),
      notes: formData.notes,
    };

    const updatedStock =
      updateStockForReturn(
        stock,
        newRecord.components
      );

    setStock(updatedStock);

    setReturnRecords((prev) => [
      newRecord,
      ...prev,
    ]);

    setShowModal(false);
    resetForm();

    alert("Uniform return recorded.");
  };

  const handleDelete = (record) => {
    const confirmed = window.confirm(
      "Delete this return record? Stock changes will be reversed."
    );

    if (!confirmed) return;

    setStock((prev) =>
      prev.map((stockItem) => {
        const component =
          record.components.find(
            (item) =>
              item.itemId ===
                stockItem.itemId &&
              item.size ===
                stockItem.size
          );

        if (!component) {
          return stockItem;
        }

        const returned =
          Number(
            component.returnedQuantity
          );

        const damaged =
          component.condition ===
          "Damaged"
            ? returned
            : 0;

        return {
          ...stockItem,
          returnedQuantity:
            Math.max(
              0,
              stockItem.returnedQuantity -
                returned
            ),
          damagedQuantity:
            Math.max(
              0,
              stockItem.damagedQuantity -
                damaged
            ),
        };
      })
    );

    setReturnRecords((prev) =>
      prev.filter(
        (item) => item.id !== record.id
      )
    );
  };

  const filteredRecords =
    returnRecords.filter(
      (record) => {
        const search =
          searchTerm.toLowerCase();

        return (
          record.employeeName
            .toLowerCase()
            .includes(search) ||
          record.employeeCode
            .toLowerCase()
            .includes(search) ||
          record.setName
            .toLowerCase()
            .includes(search)
        );
      }
    );

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
        {/* HEADER */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <Package size={16} />
              <span>
                Uniform & Stock Management
              </span>
              <span>/</span>
              <span className="text-[#C51F32]">
                Uniform Return
              </span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Uniform Return
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Record complete or partial uniform
              set returns.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-3 text-sm font-semibold text-white"
          >
            <Plus size={18} />
            Record Return
          </button>
        </div>

        {/* SUMMARY */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Summary
            label="Return Records"
            value={returnRecords.length}
            icon={
              <PackageCheck size={22} />
            }
          />

          <Summary
            label="Items Returned"
            value={returnRecords.reduce(
              (sum, record) =>
                sum +
                record.components.reduce(
                  (componentSum, component) =>
                    componentSum +
                    Number(
                      component.returnedQuantity
                    ),
                  0
                ),
              0
            )}
            icon={<Package size={22} />}
          />

          <Summary
            label="Employees"
            value={
              new Set(
                returnRecords.map(
                  (record) =>
                    record.employeeCode
                )
              ).size
            }
            icon={<User size={22} />}
          />
        </div>

        {/* TABLE */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold">
                Returned Uniform Sets
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                View complete and partial returns.
              </p>
            </div>

            <div className="relative w-full sm:w-80">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(
                    e.target.value
                  )
                }
                placeholder="Search employee or set..."
                className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#C51F32]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-4 text-left text-xs uppercase text-gray-500">
                    Employee
                  </th>
                  <th className="px-5 py-4 text-left text-xs uppercase text-gray-500">
                    Set
                  </th>
                  <th className="px-5 py-4 text-left text-xs uppercase text-gray-500">
                    Components
                  </th>
                  <th className="px-5 py-4 text-left text-xs uppercase text-gray-500">
                    Date
                  </th>
                  <th className="px-5 py-4 text-right text-xs uppercase text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {filteredRecords.map(
                  (record) => (
                    <tr
                      key={record.id}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium">
                          {
                            record.employeeName
                          }
                        </p>

                        <p className="text-xs text-gray-500">
                          {
                            record.employeeCode
                          }
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm">
                        {record.setName}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1">
                          {record.components.map(
                            (component) => (
                              <span
                                key={`${component.itemId}-${component.size}`}
                                className={`rounded-full px-2 py-1 text-xs ${
                                  component.condition ===
                                  "Damaged"
                                    ? "bg-orange-50 text-orange-700"
                                    : "bg-green-50 text-green-700"
                                }`}
                              >
                                {
                                  component.itemName
                                }{" "}
                                ×{" "}
                                {
                                  component.returnedQuantity
                                }
                              </span>
                            )
                          )}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar size={15} />
                          {
                            record.returnDate
                          }
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() =>
                              setViewRecord(
                                record
                              )
                            }
                            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-[#C51F32]"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(
                                record
                              )
                            }
                            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-red-600"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* RETURN MODAL */}
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl bg-white shadow-xl">
              <div className="flex items-center justify-between border-b px-6 py-5">
                <div>
                  <h2 className="text-lg font-semibold">
                    Record Uniform Return
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Select an issued set and record
                    component-wise returns.
                  </p>
                </div>

                <button
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-6 p-6"
              >
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium">
                      Issued Uniform Set *
                    </label>

                    <select
                      value={formData.issueId}
                      onChange={(e) =>
                        handleIssueChange(
                          e.target.value
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                      required
                    >
                      <option value="">
                        Select issued uniform set
                      </option>

                      {availableIssues.map(
                        (issue) => (
                          <option
                            key={issue.id}
                            value={issue.id}
                          >
                            {issue.employeeName} —{" "}
                            {issue.setName} —{" "}
                            {issue.setQuantity} Sets —{" "}
                            {issue.issueDate}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  {selectedIssue && (
                    <div className="md:col-span-2 rounded-lg bg-gray-50 p-4">
                      <div className="grid gap-4 md:grid-cols-3">
                        <Info
                          label="Employee"
                          value={
                            selectedIssue.employeeName
                          }
                        />

                        <Info
                          label="Set"
                          value={
                            selectedIssue.setName
                          }
                        />

                        <Info
                          label="Issued Sets"
                          value={
                            selectedIssue.setQuantity
                          }
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Return Date *
                    </label>

                    <input
                      type="date"
                      value={formData.returnDate}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          returnDate:
                            e.target.value,
                        }))
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Notes
                    </label>

                    <input
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          notes:
                            e.target.value,
                        }))
                      }
                      placeholder="Optional notes"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>

                {formData.components.length >
                  0 && (
                  <div className="overflow-x-auto rounded-lg border">
                    <table className="w-full min-w-[800px]">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs uppercase text-gray-500">
                            Component
                          </th>

                          <th className="px-4 py-3 text-left text-xs uppercase text-gray-500">
                            Size
                          </th>

                          <th className="px-4 py-3 text-center text-xs uppercase text-gray-500">
                            Issued
                          </th>

                          <th className="px-4 py-3 text-center text-xs uppercase text-gray-500">
                            Remaining
                          </th>

                          <th className="px-4 py-3 text-center text-xs uppercase text-gray-500">
                            Return
                          </th>

                          <th className="px-4 py-3 text-left text-xs uppercase text-gray-500">
                            Condition
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y">
                        {formData.components.map(
                          (component) => (
                            <tr
                              key={
                                component.itemId
                              }
                            >
                              <td className="px-4 py-3 text-sm font-medium">
                                {
                                  component.itemName
                                }
                              </td>

                              <td className="px-4 py-3 text-sm">
                                {
                                  component.size
                                }
                              </td>

                              <td className="px-4 py-3 text-center">
                                {
                                  component.issuedQuantity
                                }
                              </td>

                              <td className="px-4 py-3 text-center text-sm font-medium text-blue-700">
                                {
                                  component.remainingQuantity
                                }
                              </td>

                              <td className="px-4 py-3 text-center">
                                <input
                                  type="number"
                                  min="0"
                                  max={
                                    component.remainingQuantity
                                  }
                                  value={
                                    component.returnedQuantity
                                  }
                                  onChange={(
                                    e
                                  ) =>
                                    updateComponent(
                                      component.itemId,
                                      "returnedQuantity",
                                      e.target
                                        .value
                                    )
                                  }
                                  className="w-24 rounded-lg border border-gray-300 px-2 py-2 text-center text-sm"
                                />
                              </td>

                              <td className="px-4 py-3">
                                <select
                                  value={
                                    component.condition
                                  }
                                  onChange={(
                                    e
                                  ) =>
                                    updateComponent(
                                      component.itemId,
                                      "condition",
                                      e.target
                                        .value
                                    )
                                  }
                                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                                >
                                  <option value="Good">
                                    Good
                                  </option>
                                  <option value="Damaged">
                                    Damaged
                                  </option>
                                  <option value="Lost">
                                    Lost
                                  </option>
                                </select>
                              </td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="flex justify-end gap-3 border-t pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      setShowModal(false)
                    }
                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Record Return
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* VIEW */}
        {viewRecord && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
              <div className="flex items-center justify-between border-b px-6 py-5">
                <h2 className="font-semibold">
                  Return Details
                </h2>

                <button
                  onClick={() =>
                    setViewRecord(null)
                  }
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-5 p-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <Info
                    label="Employee"
                    value={
                      viewRecord.employeeName
                    }
                  />
                  <Info
                    label="Set"
                    value={
                      viewRecord.setName
                    }
                  />
                  <Info
                    label="Return Date"
                    value={
                      viewRecord.returnDate
                    }
                  />
                  <Info
                    label="Notes"
                    value={
                      viewRecord.notes ||
                      "—"
                    }
                  />
                </div>

                <div className="overflow-hidden rounded-lg border">
                  {viewRecord.components.map(
                    (component) => (
                      <div
                        key={`${component.itemId}-${component.size}`}
                        className="flex items-center justify-between border-b p-4 last:border-b-0"
                      >
                        <div>
                          <p className="text-sm font-medium">
                            {
                              component.itemName
                            }
                          </p>
                          <p className="text-xs text-gray-500">
                            Size:{" "}
                            {
                              component.size
                            }
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-semibold">
                            Returned:{" "}
                            {
                              component.returnedQuantity
                            }
                          </p>
                          <p className="text-xs text-gray-500">
                            {
                              component.condition
                            }
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

function Summary({
  label,
  value,
  icon,
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">
            {label}
          </p>
          <p className="mt-2 text-2xl font-bold">
            {value}
          </p>
        </div>

        <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
          {icon}
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-lg bg-gray-50 p-3">
      <p className="text-xs text-gray-500">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium">
        {value}
      </p>
    </div>
  );
}

export default UniformReturn;