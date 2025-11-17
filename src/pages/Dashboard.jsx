import React, { useState } from "react";
import {
  Sidebar,
  StatCard,
  TransactionList,
  TopSpending,
  QuickActions,
  DashboardHeader,
} from "../components/dashboard";
import { Modal } from "../components/ui";
import NewTransactionForm from "../components/forms/NewTransactionForm";
import IncomePage from "./IncomePage";
import ExpensePage from "./ExpensePage";
import TransfersPage from "./TransfersPage";
import GiftsPage from "./GiftsPage";
import SettingsPage from "./SettingsPage";

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [transactionType, setTransactionType] = useState("income");

  // Sample data — will come from backend API
  const stats = {
    totalIncome: 350000,
    totalExpenses: 112500,
    netBalance: 237500,
    bankCharges: 1500,
    biggestCategory: "Food & Drinks",
    biggestCategoryAmount: 45000,
  };

  const recentTransactions = [
    {
      id: 1,
      type: "income",
      category: "Salary",
      amount: 150000,
      date: "2025-11-15T10:00:00Z",
    },
    {
      id: 2,
      type: "expense",
      category: "Food",
      amount: -5500,
      date: "2025-11-14T14:30:00Z",
    },
    {
      id: 3,
      type: "expense",
      category: "Transport",
      amount: -2000,
      date: "2025-11-14T08:00:00Z",
    },
    {
      id: 4,
      type: "transfer",
      category: "Sent to Chukwu",
      amount: -10000,
      date: "2025-11-13T16:45:00Z",
    },
    {
      id: 5,
      type: "gift",
      category: "Birthday gift received",
      amount: 20000,
      date: "2025-11-12T12:00:00Z",
    },
  ];

  const handleNewTransaction = (type = null) => {
    // If type is explicitly passed, use it (from Quick Actions)
    // Otherwise, determine from active section
    let transactionType = type;
    if (!transactionType) {
      switch (activeSection) {
        case "income":
          transactionType = "income";
          break;
        case "expenses":
          transactionType = "expense";
          break;
        case "transfers":
          transactionType = "transfer";
          break;
        case "gifts":
          transactionType = "gift";
          break;
        default:
          transactionType = "income"; // Default to income for overview
      }
    }
    setTransactionType(transactionType);
    setShowTransactionModal(true);
  };

  const handleTransactionSubmit = (data) => {
    console.log("New transaction:", data);
    // TODO: Send to backend API
  };

  const handleViewAllTransactions = () => {
    // For now, show income page which has all income transactions
    // TODO: Create a combined transactions page that shows all types
    setActiveSection("income");
  };

  return (
    <div className="min-h-screen bg-[#F4F8F7] flex flex-col md:flex-row">
      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      {/* Main Content */}
      <main
        className={`flex-1 overflow-y-auto pb-20 md:pb-0 ${
          isCollapsed ? "md:ml-20" : "md:ml-64"
        } transition-all duration-300`}
      >
        {/* Header */}
        <DashboardHeader
          title="Dashboard"
          subtitle="Welcome back! Here's your financial overview."
          onNewTransaction={() => handleNewTransaction()}
        />

        {/* Dashboard Content */}
        <div className="p-4 md:p-8">
          {/* Render based on active section */}
          {activeSection === "income" ? (
            <IncomePage />
          ) : activeSection === "expenses" ? (
            <ExpensePage />
          ) : activeSection === "transfers" ? (
            <TransfersPage />
          ) : activeSection === "gifts" ? (
            <GiftsPage />
          ) : activeSection === "settings" ? (
            <SettingsPage />
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard
                  label="Total Income (Month)"
                  value={stats.totalIncome}
                  subtext={{ text: "↑ Track your earnings", type: "success" }}
                />
                <StatCard
                  label="Total Expenses (Month)"
                  value={stats.totalExpenses}
                  subtext={{ text: "↓ Monitor spending", type: "error" }}
                />
                <StatCard
                  label="Net Balance"
                  value={stats.netBalance}
                  subtext={{ text: "Your current wealth", type: "white" }}
                  variant="gradient"
                />
                <StatCard
                  label="Bank Charges"
                  value={stats.bankCharges}
                  subtext={{ text: "Fees this month", type: "neutral" }}
                />
              </div>

              {/* Main Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Transactions */}
                <div className="lg:col-span-2">
                  <TransactionList
                    transactions={recentTransactions}
                    onViewAll={handleViewAllTransactions}
                  />
                </div>

                {/* Quick Stats & Actions */}
                <div className="space-y-6">
                  <TopSpending
                    category={stats.biggestCategory}
                    amount={stats.biggestCategoryAmount}
                  />
                  <QuickActions
                    onAddIncome={() => handleNewTransaction("income")}
                    onAddExpense={() => handleNewTransaction("expense")}
                    onAddTransfer={() => handleNewTransaction("transfer")}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* New Transaction Modal */}
      <Modal
        isOpen={showTransactionModal}
        onClose={() => setShowTransactionModal(false)}
        title="New Transaction"
      >
        <NewTransactionForm
          onClose={() => setShowTransactionModal(false)}
          onSubmit={handleTransactionSubmit}
          initialType={transactionType}
        />
      </Modal>
    </div>
  );
};

export default Dashboard;
