import React from "react";
import {
  ResponsiveContainer,
  BarChart as RechartsBarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

/* =========================================================
   CONSTANTS
========================================================= */

const COLORS = [
  "#C51F32",
  "#6B7280",
  "#9CA3AF",
  "#374151",
  "#D1D5DB",
  "#991B1B",
  "#4B5563",
  "#EF4444",
];

/* =========================================================
   CURRENCY FORMATTER
========================================================= */

const formatCurrency = (value) => {
  const number = Number(value) || 0;

  return `₹${number.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
};

/* =========================================================
   NUMBER FORMATTER
========================================================= */

const formatNumber = (value) => {
  return Number(value || 0).toLocaleString("en-IN");
};

/* =========================================================
   COMMON CHART CARD
========================================================= */

function ChartCard({ title, subtitle, children }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-gray-900">
          {title}
        </h3>

        {subtitle && (
          <p className="mt-1 text-xs text-gray-500">
            {subtitle}
          </p>
        )}
      </div>

      {children}
    </div>
  );
}

/* =========================================================
   EMPTY CHART
========================================================= */

function EmptyChart() {
  return (
    <div className="flex h-[300px] items-center justify-center text-sm text-gray-500">
      No chart data available.
    </div>
  );
}

/* =========================================================
   CUSTOM TOOLTIP
========================================================= */

function CustomTooltip({
  active,
  payload,
  label,
  currency = false,
}) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-lg">
      {label && (
        <p className="mb-1 text-xs font-semibold text-gray-800">
          {label}
        </p>
      )}

      {payload.map((entry, index) => (
        <div
          key={index}
          className="flex items-center justify-between gap-4 text-xs"
        >
          <span className="text-gray-500">
            {entry.name}
          </span>

          <span className="font-semibold text-gray-800">
            {currency
              ? formatCurrency(entry.value)
              : formatNumber(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   PIE TOOLTIP
========================================================= */

function PieTooltip({ active, payload, currency = false }) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const item = payload[0];

  return (
    <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-lg">
      <p className="text-xs font-semibold text-gray-800">
        {item.name}
      </p>

      <p className="mt-1 text-xs text-gray-500">
        {currency
          ? formatCurrency(item.value)
          : formatNumber(item.value)}
      </p>
    </div>
  );
}

/* =========================================================
   PIE CHART COMPONENT
========================================================= */

function ReportPieChart({
  data,
  dataKey,
  nameKey = "name",
  currency = false,
  height = 300,
}) {
  if (!data || data.length === 0) {
    return <EmptyChart />;
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey={dataKey}
          nameKey={nameKey}
          cx="50%"
          cy="45%"
          outerRadius={95}
          innerRadius={45}
          paddingAngle={2}
          labelLine={false}
          label={({ name, percent }) =>
            `${name} ${(percent * 100).toFixed(0)}%`
          }
        >
          {data.map((_, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip
          content={
            <PieTooltip currency={currency} />
          }
        />

        <Legend
          verticalAlign="bottom"
          height={36}
          wrapperStyle={{
            fontSize: "11px",
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

/* =========================================================
   COMPARISON BAR CHART
========================================================= */

function ReportBarChart({
  data,
  firstKey,
  secondKey,
  firstLabel,
  secondLabel,
  currency = false,
  height = 300,
}) {
  if (!data || data.length === 0) {
    return <EmptyChart />;
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBarChart
        data={data}
        margin={{
          top: 10,
          right: 10,
          left: 0,
          bottom: 10,
        }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
        />

        <XAxis
          dataKey="label"
          tick={{
            fontSize: 11,
            fill: "#6B7280",
          }}
          tickLine={false}
          axisLine={{
            stroke: "#E5E7EB",
          }}
        />

        <YAxis
          tick={{
            fontSize: 11,
            fill: "#6B7280",
          }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) =>
            currency
              ? `₹${Number(value).toLocaleString("en-IN")}`
              : Number(value).toLocaleString("en-IN")
          }
        />

        <Tooltip
          content={
            <CustomTooltip currency={currency} />
          }
        />

        <Legend
          wrapperStyle={{
            fontSize: "11px",
          }}
        />

        <Bar
          dataKey={firstKey}
          name={firstLabel}
          fill="#C51F32"
          radius={[5, 5, 0, 0]}
          maxBarSize={35}
        />

        <Bar
          dataKey={secondKey}
          name={secondLabel}
          fill="#9CA3AF"
          radius={[5, 5, 0, 0]}
          maxBarSize={35}
        />
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}

/* =========================================================
   SINGLE BAR CHART
========================================================= */

function SingleBarChart({
  data,
  valueKey,
  label = "Value",
  currency = false,
  height = 300,
}) {
  if (!data || data.length === 0) {
    return <EmptyChart />;
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBarChart
        data={data}
        margin={{
          top: 10,
          right: 10,
          left: 0,
          bottom: 10,
        }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
        />

        <XAxis
          dataKey="label"
          tick={{
            fontSize: 11,
            fill: "#6B7280",
          }}
          tickLine={false}
          axisLine={{
            stroke: "#E5E7EB",
          }}
        />

        <YAxis
          tick={{
            fontSize: 11,
            fill: "#6B7280",
          }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) =>
            currency
              ? `₹${Number(value).toLocaleString("en-IN")}`
              : Number(value).toLocaleString("en-IN")
          }
        />

        <Tooltip
          content={
            <CustomTooltip currency={currency} />
          }
        />

        <Bar
          dataKey={valueKey}
          name={label}
          fill="#C51F32"
          radius={[5, 5, 0, 0]}
          maxBarSize={45}
        />
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}

/* =========================================================
   LINE CHART
========================================================= */

function ReportLineChart({
  data,
  lines,
  height = 300,
  currency = false,
}) {
  if (!data || data.length === 0) {
    return <EmptyChart />;
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart
        data={data}
        margin={{
          top: 10,
          right: 15,
          left: 0,
          bottom: 10,
        }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
        />

        <XAxis
          dataKey="label"
          tick={{
            fontSize: 11,
            fill: "#6B7280",
          }}
          tickLine={false}
          axisLine={{
            stroke: "#E5E7EB",
          }}
        />

        <YAxis
          tick={{
            fontSize: 11,
            fill: "#6B7280",
          }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) =>
            currency
              ? `₹${Number(value).toLocaleString("en-IN")}`
              : Number(value).toLocaleString("en-IN")
          }
        />

        <Tooltip
          content={
            <CustomTooltip currency={currency} />
          }
        />

        <Legend
          wrapperStyle={{
            fontSize: "11px",
          }}
        />

        {lines.map((line, index) => (
          <Line
            key={line.dataKey}
            type="monotone"
            dataKey={line.dataKey}
            name={line.label}
            stroke={COLORS[index % COLORS.length]}
            strokeWidth={2.5}
            dot={{
              r: 4,
            }}
            activeDot={{
              r: 6,
            }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

/* =========================================================
   PAYROLL CHARTS
========================================================= */

export function PayrollCharts({ data = [] }) {
  const grossNetData = data.map((item) => ({
    label: item.employeeId,
    gross: Number(item.gross) || 0,
    net: Number(item.net) || 0,
  }));

  const totalSalaryComposition = data.reduce(
    (acc, item) => {
      acc.net += Number(item.net) || 0;
      acc.deductions += Number(item.deductions) || 0;

      return acc;
    },
    {
      net: 0,
      deductions: 0,
    }
  );

  const salaryCompositionData = [
    {
      name: "Net Salary",
      value: totalSalaryComposition.net,
    },
    {
      name: "Deductions",
      value: totalSalaryComposition.deductions,
    },
  ].filter((item) => item.value > 0);

  return (
    <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
      {/* CHART 1 */}
      <ChartCard
        title="Gross vs Net Salary"
        subtitle="Comparison of gross and net salary by employee"
      >
        <ReportBarChart
          data={grossNetData}
          firstKey="gross"
          secondKey="net"
          firstLabel="Gross Salary"
          secondLabel="Net Salary"
          currency
        />
      </ChartCard>

      {/* CHART 2 */}
      <ChartCard
        title="Salary Composition"
        subtitle="Net salary versus total deductions"
      >
        <ReportPieChart
          data={salaryCompositionData}
          dataKey="value"
          nameKey="name"
          currency
        />
      </ChartCard>
    </div>
  );
}

/* =========================================================
   CLIENT CHARTS
========================================================= */

export function ClientCharts({ data = [] }) {
  const clientMap = {};

  data.forEach((item) => {
    const client = item.client || "Unknown Client";

    if (!clientMap[client]) {
      clientMap[client] = {
        client,
        present: 0,
        absent: 0,
        employees: 0,
      };
    }

    clientMap[client].present +=
      Number(item.present) || 0;

    clientMap[client].absent +=
      Number(item.absent) || 0;

    clientMap[client].employees += 1;
  });

  const clientRows = Object.values(clientMap);

  /* ---------------------------------------------
     Attendance pie data
  --------------------------------------------- */

  const attendanceData = [
    {
      name: "Present",
      value: clientRows.reduce(
        (sum, item) => sum + item.present,
        0
      ),
    },
    {
      name: "Absent",
      value: clientRows.reduce(
        (sum, item) => sum + item.absent,
        0
      ),
    },
  ].filter((item) => item.value > 0);

  /* ---------------------------------------------
     Employees by client
  --------------------------------------------- */

  const deploymentData = clientRows.map((item) => ({
    label: item.client,
    employees: item.employees,
  }));

  return (
    <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
      {/* CHART 1 */}
      <ChartCard
        title="Client Attendance"
        subtitle="Overall present versus absent attendance"
      >
        <ReportPieChart
          data={attendanceData}
          dataKey="value"
          nameKey="name"
        />
      </ChartCard>

      {/* CHART 2 */}
      <ChartCard
        title="Employees by Client"
        subtitle="Number of employees deployed for each client"
      >
        <SingleBarChart
          data={deploymentData}
          valueKey="employees"
          label="Employees"
        />
      </ChartCard>
    </div>
  );
}

/* =========================================================
   STATUTORY / PF & ESI CHARTS
========================================================= */

export function StatutoryCharts({ data = [] }) {
  const totalEmployeeContribution = data.reduce(
    (sum, item) =>
      sum +
      (Number(item.pfEmployee) || 0) +
      (Number(item.esiEmployee) || 0),
    0
  );

  const totalEmployerContribution = data.reduce(
    (sum, item) =>
      sum +
      (Number(item.pfEmployer) || 0) +
      (Number(item.esiEmployer) || 0),
    0
  );

  const totalPF = data.reduce(
    (sum, item) =>
      sum + (Number(item.pfTotal) || 0),
    0
  );

  const totalESI = data.reduce(
    (sum, item) =>
      sum + (Number(item.esiTotal) || 0),
    0
  );

  /* ---------------------------------------------
     Employee vs Employer
  --------------------------------------------- */

  const contributionData = [
    {
      name: "Employee",
      value: totalEmployeeContribution,
    },
    {
      name: "Employer",
      value: totalEmployerContribution,
    },
  ].filter((item) => item.value > 0);

  /* ---------------------------------------------
     PF vs ESI
  --------------------------------------------- */

  const pfEsiData = [
    {
      name: "PF",
      value: totalPF,
    },
    {
      name: "ESI",
      value: totalESI,
    },
  ].filter((item) => item.value > 0);

  return (
    <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
      {/* CHART 1 */}
      <ChartCard
        title="Employee vs Employer Contribution"
        subtitle="Combined PF and ESI contribution"
      >
        <ReportPieChart
          data={contributionData}
          dataKey="value"
          nameKey="name"
          currency
        />
      </ChartCard>

      {/* CHART 2 */}
      <ChartCard
        title="PF vs ESI Contribution"
        subtitle="Comparison of total PF and ESI contribution"
      >
        <ReportPieChart
          data={pfEsiData}
          dataKey="value"
          nameKey="name"
          currency
        />
      </ChartCard>
    </div>
  );
}

/* =========================================================
   EMPLOYEE CHARTS
========================================================= */

export function EmployeeCharts({ data = [], joiningData = [] }) {
  const departmentMap = {};

  data.forEach((item) => {
    const department =
      item.designation || "Other";

    departmentMap[department] =
      (departmentMap[department] || 0) + 1;
  });

  const departmentData = Object.entries(
    departmentMap
  ).map(([name, value]) => ({
    name,
    value,
  }));

  const joiningMap = {};

  joiningData.forEach((item) => {
    const date = item.joiningDate || item.date;

    if (!date) return;

    const month = new Date(date).toLocaleString(
      "en-US",
      {
        month: "short",
      }
    );

    joiningMap[month] =
      (joiningMap[month] || 0) + 1;
  });

  const joiningTrendData = Object.entries(
    joiningMap
  ).map(([label, count]) => ({
    label,
    count,
  }));

  return (
    <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
      <ChartCard
        title="Employees by Designation"
        subtitle="Distribution of employees by designation"
      >
        <ReportPieChart
          data={departmentData}
          dataKey="value"
          nameKey="name"
        />
      </ChartCard>

      <ChartCard
        title="Employee Joining Trend"
        subtitle="Employee joining activity over time"
      >
        <ReportLineChart
          data={joiningTrendData}
          lines={[
            {
              dataKey: "count",
              label: "New Employees",
            },
          ]}
        />
      </ChartCard>
    </div>
  );
}

/* =========================================================
   ATTENDANCE CHARTS
========================================================= */

export function AttendanceCharts({ data = [] }) {
  const present = data.reduce(
    (sum, item) =>
      sum + (Number(item.present) || 0),
    0
  );

  const absent = data.reduce(
    (sum, item) =>
      sum + (Number(item.absent) || 0),
    0
  );

  const late = data.reduce(
    (sum, item) =>
      sum + (Number(item.late) || 0),
    0
  );

  const attendanceData = [
    {
      name: "Present",
      value: present,
    },
    {
      name: "Absent",
      value: absent,
    },
  ].filter((item) => item.value > 0);

  const trendData = [
    {
      label: "Present",
      present,
    },
    {
      label: "Absent",
      absent,
    },
    {
      label: "Late",
      late,
    },
  ];

  return (
    <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
      <ChartCard
        title="Attendance Status"
        subtitle="Present versus absent attendance"
      >
        <ReportPieChart
          data={attendanceData}
          dataKey="value"
          nameKey="name"
        />
      </ChartCard>

      <ChartCard
        title="Attendance Overview"
        subtitle="Present, absent and late attendance"
      >
        <SingleBarChart
          data={trendData}
          valueKey="present"
          label="Present"
        />
      </ChartCard>
    </div>
  );
}

/* =========================================================
   DEPLOYMENT CHARTS
========================================================= */

export function DeploymentCharts({ data = [] }) {
  const branchMap = {};

  data.forEach((item) => {
    const branch =
      item.branch || "Unknown Branch";

    branchMap[branch] =
      (branchMap[branch] || 0) +
      (Number(item.employees) || 0);
  });

  const branchData = Object.entries(
    branchMap
  ).map(([name, value]) => ({
    name,
    value,
  }));

  const venueData = data.map((item) => ({
    label: item.venue || "Unknown Venue",
    employees:
      Number(item.employees) || 0,
  }));

  return (
    <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
      <ChartCard
        title="Employees by Branch"
        subtitle="Employee deployment distribution by branch"
      >
        <ReportPieChart
          data={branchData}
          dataKey="value"
          nameKey="name"
        />
      </ChartCard>

      <ChartCard
        title="Employees by Venue"
        subtitle="Employees deployed at each venue"
      >
        <SingleBarChart
          data={venueData}
          valueKey="employees"
          label="Employees"
        />
      </ChartCard>
    </div>
  );
}

/* =========================================================
   UNIFORM CHARTS
========================================================= */

export function UniformCharts({ data = [] }) {
  const stockMap = {};

  data.forEach((item) => {
    const type =
      item.uniformType ||
      item.type ||
      "Other";

    stockMap[type] =
      (stockMap[type] || 0) +
      (Number(item.quantity) || 0);
  });

  const stockData = Object.entries(
    stockMap
  ).map(([name, value]) => ({
    name,
    value,
  }));

  const issueReturnData = [
    {
      label: "Issued",
      value: data.reduce(
        (sum, item) =>
          sum +
          (Number(item.issued) || 0),
        0
      ),
    },
    {
      label: "Returned",
      value: data.reduce(
        (sum, item) =>
          sum +
          (Number(item.returned) || 0),
        0
      ),
    },
    {
      label: "Damaged",
      value: data.reduce(
        (sum, item) =>
          sum +
          (Number(item.damaged) || 0),
        0
      ),
    },
  ];

  return (
    <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
      <ChartCard
        title="Uniform Stock Distribution"
        subtitle="Available stock by uniform type"
      >
        <ReportPieChart
          data={stockData}
          dataKey="value"
          nameKey="name"
        />
      </ChartCard>

      <ChartCard
        title="Issued vs Returned vs Damaged"
        subtitle="Uniform movement overview"
      >
        <SingleBarChart
          data={issueReturnData}
          valueKey="value"
          label="Quantity"
        />
      </ChartCard>
    </div>
  );
}

/* =========================================================
   DEFAULT EXPORT
========================================================= */

export default {
  PayrollCharts,
  ClientCharts,
  StatutoryCharts,
  EmployeeCharts,
  AttendanceCharts,
  DeploymentCharts,
  UniformCharts,
};