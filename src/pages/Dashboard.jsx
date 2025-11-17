import React, { useState, useRef } from "react";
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

  // Centralized transaction state
  const idCounter = useRef(10);

  // ID generator function to pass to child components
  const generateId = () => {
    return idCounter.current++;
  };

  const [incomeList, setIncomeList] = useState([
    {
      id: 1,
      amount: 150000,
      source: "Main Job",
      category: "Salary",
      paymentMethod: "transfer",
      date: "2025-11-15",
      notes: "Monthly salary",
    },
    {
      id: 2,
      amount: 50000,
      source: "Freelance Project",
      category: "Client Work",
      paymentMethod: "transfer",
      date: "2025-11-10",
      notes: "Website development",
    },
    {
      id: 3,
      amount: 25000,
      source: "Side Business",
      category: "Business",
      paymentMethod: "cash",
      date: "2025-11-08",
      notes: "",
    },
  ]);

  const [expenseList, setExpenseList] = useState([
    {
      id: 4,
      amount: 5500,
      type: "Food",
      category: "Food",
      paymentMethod: "pos",
      date: "2025-11-14",
      notes: "Lunch at restaurant",
    },
    {
      id: 5,
      amount: 2000,
      type: "Transport",
      category: "Transport",
      paymentMethod: "cash",
      date: "2025-11-14",
      notes: "Uber to office",
    },
    {
      id: 6,
      amount: 3500,
      type: "Data",
      category: "Data",
      paymentMethod: "transfer",
      date: "2025-11-13",
      notes: "MTN data subscription",
    },
  ]);

  const [transferList, setTransferList] = useState([
    {
      id: 7,
      amount: 10000,
      name: "Chukwu",
      bank: "GTBank",
      purpose: "Loan repayment",
      direction: "sent",
      date: "2025-11-13",
      notes: "",
    },
    {
      id: 8,
      amount: 25000,
      name: "Ada Johnson",
      bank: "Access Bank",
      purpose: "Payment for services",
      direction: "received",
      date: "2025-11-10",
      notes: "",
    },
  ]);

  const [giftList, setGiftList] = useState([
    {
      id: 9,
      amount: 20000,
      person: "Uncle Emeka",
      purpose: "Birthday gift",
      type: "cash",
      direction: "received",
      date: "2025-11-12",
      notes: "",
    },
  ]);

  // Calculate stats from actual data
  const calculateStats = () => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    // Filter function for current month
    const isCurrentMonth = (dateString) => {
      const itemDate = new Date(dateString);
      return (
        itemDate.getMonth() === currentMonth &&
        itemDate.getFullYear() === currentYear
      );
    };

    // Calculate total income from all sources
    const incomeFromSalary = incomeList
      .filter((item) => isCurrentMonth(item.date))
      .reduce((sum, item) => sum + parseFloat(item.amount), 0);

    const incomeFromTransfers = transferList
      .filter(
        (item) => item.direction === "received" && isCurrentMonth(item.date)
      )
      .reduce((sum, item) => sum + parseFloat(item.amount), 0);

    const incomeFromGifts = giftList
      .filter(
        (item) => item.direction === "received" && isCurrentMonth(item.date)
      )
      .reduce((sum, item) => sum + parseFloat(item.amount), 0);

    const totalIncome =
      incomeFromSalary + incomeFromTransfers + incomeFromGifts;

    // Calculate total expenses from all sources
    const regularExpenses = expenseList
      .filter((item) => isCurrentMonth(item.date))
      .reduce((sum, item) => sum + parseFloat(item.amount), 0);

    const expensesFromTransfers = transferList
      .filter((item) => item.direction === "sent" && isCurrentMonth(item.date))
      .reduce((sum, item) => sum + parseFloat(item.amount), 0);

    const expensesFromGifts = giftList
      .filter((item) => item.direction === "given" && isCurrentMonth(item.date))
      .reduce((sum, item) => sum + parseFloat(item.amount), 0);

    const totalExpenses =
      regularExpenses + expensesFromTransfers + expensesFromGifts;

    // Calculate biggest expense category (combining all expense types)
    const categoryTotals = {};

    // Add regular expenses
    expenseList
      .filter((item) => isCurrentMonth(item.date))
      .forEach((item) => {
        const category = item.category || item.type;
        if (!categoryTotals[category]) {
          categoryTotals[category] = 0;
        }
        categoryTotals[category] += parseFloat(item.amount);
      });

    // Add transfers sent as "Transfers" category
    transferList
      .filter((item) => item.direction === "sent" && isCurrentMonth(item.date))
      .forEach((item) => {
        const category = "Transfers";
        if (!categoryTotals[category]) {
          categoryTotals[category] = 0;
        }
        categoryTotals[category] += parseFloat(item.amount);
      });

    // Add gifts given as "Gifts" category
    giftList
      .filter((item) => item.direction === "given" && isCurrentMonth(item.date))
      .forEach((item) => {
        const category = "Gifts";
        if (!categoryTotals[category]) {
          categoryTotals[category] = 0;
        }
        categoryTotals[category] += parseFloat(item.amount);
      });

    const biggestCategory =
      Object.keys(categoryTotals).length > 0
        ? Object.keys(categoryTotals).reduce((a, b) =>
            categoryTotals[a] > categoryTotals[b] ? a : b
          )
        : "None";
    const biggestCategoryAmount = categoryTotals[biggestCategory] || 0;

    return {
      totalIncome,
      totalExpenses,
      netBalance: totalIncome - totalExpenses,
      bankCharges: 1500, // TODO: Calculate from actual bank charges
      biggestCategory,
      biggestCategoryAmount,
    };
  };

  const stats = calculateStats();

  // Get recent transactions (last 5 from all types)
  const getRecentTransactions = () => {
    const allTransactions = [
      ...incomeList.map((item) => ({
        id: item.id,
        type: "income",
        category: item.source,
        amount: parseFloat(item.amount),
        date: new Date(item.date).toISOString(),
      })),
      ...expenseList.map((item) => ({
        id: item.id,
        type: "expense",
        category: item.type,
        amount: -parseFloat(item.amount),
        date: new Date(item.date).toISOString(),
      })),
      ...transferList.map((item) => ({
        id: item.id,
        type: "transfer",
        category: `${item.direction === "sent" ? "Sent to" : "Received from"} ${
          item.name
        }`,
        amount:
          item.direction === "sent"
            ? -parseFloat(item.amount)
            : parseFloat(item.amount),
        date: new Date(item.date).toISOString(),
      })),
      ...giftList.map((item) => ({
        id: item.id,
        type: "gift",
        category: `${item.direction === "received" ? "Gift from" : "Gift to"} ${
          item.person
        }`,
        amount:
          item.direction === "received"
            ? parseFloat(item.amount)
            : -parseFloat(item.amount),
        date: new Date(item.date).toISOString(),
      })),
    ];

    return allTransactions
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  };

  const recentTransactions = getRecentTransactions();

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
    const newTransaction = {
      id: idCounter.current++,
      ...data,
      amount: parseFloat(data.amount),
    };

    switch (data.type) {
      case "income":
        setIncomeList([...incomeList, newTransaction]);
        break;
      case "expense":
        setExpenseList([...expenseList, newTransaction]);
        break;
      case "transfer":
        setTransferList([...transferList, newTransaction]);
        break;
      case "gift":
        setGiftList([...giftList, newTransaction]);
        break;
      default:
        break;
    }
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
            <IncomePage
              incomeList={incomeList}
              setIncomeList={setIncomeList}
              generateId={generateId}
            />
          ) : activeSection === "expenses" ? (
            <ExpensePage
              expenseList={expenseList}
              setExpenseList={setExpenseList}
              generateId={generateId}
            />
          ) : activeSection === "transfers" ? (
            <TransfersPage
              transferList={transferList}
              setTransferList={setTransferList}
              generateId={generateId}
            />
          ) : activeSection === "gifts" ? (
            <GiftsPage
              giftList={giftList}
              setGiftList={setGiftList}
              generateId={generateId}
            />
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
