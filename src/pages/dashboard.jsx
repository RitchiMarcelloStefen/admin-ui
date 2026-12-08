import MainLayout from "../assets/components/Layouts/MainLayout";
import CardBalance from "../assets/components/Fragments/CardBalance";
import CardGoal from "../assets/components/Fragments/CardGoal";
import CardStatistic from "../assets/components/Fragments/CardStatistic";
import CardUpcomingBill from "../assets/components/Fragments/CardUpcomingBill";
import CardRecentTransaction from "../assets/components/Fragments/CardRecentTransaction";
import CardExpenseBreakdown from "../assets/components/Fragments/CardExpenseBreakdown";
import {
  transactions,
  bills,
  expensesBreakdowns,
  balances,
  goals,
  expensesStatistics,
} from "../data";

function DashboardPage() {
  return (
    <MainLayout>
      <div className="grid gap-6 sm:grid-cols-12">
        <div className="sm:col-span-4">
          <CardBalance data={balances} />
        </div>
        <div className="sm:col-span-4">
          <CardGoal data={goals} />
        </div>
        <div className="sm:col-span-4">
          <CardUpcomingBill data={bills} />
        </div>
        <div className="sm:col-span-4 sm:row-span-2">
          <CardRecentTransaction data={transactions} />
        </div>
        <div className="sm:col-span-8">
          <CardStatistic data={expensesStatistics} />
        </div>
        <div className="sm:col-span-8">
          <CardExpenseBreakdown data={expensesBreakdowns} />
        </div>
      </div>
    </MainLayout>
  );
}

export default DashboardPage;
