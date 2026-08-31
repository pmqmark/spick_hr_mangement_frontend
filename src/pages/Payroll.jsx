import DashboardLayout from "../components/layout/DashboardLayout"
import PayrollDashboard from "../components/Payroll/PayrollDashboard"

function Payroll() {
  return (
    <>
      <DashboardLayout>
        <PayrollDashboard/>
      </DashboardLayout>
    </>
  )
}

export default Payroll
