
// import React, { useState, useEffect } from "react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { motion } from "framer-motion";
// import {
//   PieChart, Pie, Cell, Tooltip,
//   BarChart, Bar, XAxis, YAxis,
//   CartesianGrid, Legend, ResponsiveContainer
// } from "recharts";

// const COLORS = ["#4ade80", "#f87171", "#60a5fa", "#fbbf24", "#a78bfa"];

// export default function IncomeExpenseApp() {
//   const [records, setRecords] = useState([]);
//   const [type, setType] = useState("expense");
//   const [category, setCategory] = useState("");
//   const [amount, setAmount] = useState("");
//   const [date, setDate] = useState("");
//   const [editingId, setEditingId] = useState(null);

//   const [darkMode, setDarkMode] = useState(
//     localStorage.getItem("theme") === "dark"
//   );

//   useEffect(() => {
//     const saved = localStorage.getItem("finance-records");
//     if (saved) setRecords(JSON.parse(saved));
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("finance-records", JSON.stringify(records));
//   }, [records]);

//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("theme", "dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("theme", "light");
//     }
//   }, [darkMode]);

//   const addRecord = () => {
//     if (!amount || !category || !date) return;

//     if (editingId) {
//       setRecords(records.map(r =>
//         r.id === editingId
//           ? { ...r, type, category, amount: Number(amount), date }
//           : r
//       ));
//       setEditingId(null);
//     } else {
//       const newRecord = {
//         id: Date.now(),
//         type,
//         category,
//         amount: Number(amount),
//         date,
//       };
//       setRecords([newRecord, ...records]);
//     }

//     setAmount("");
//     setCategory("");
//     setDate("");
//   };

//   const deleteRecord = (id) => {
//     setRecords(records.filter((r) => r.id !== id));
//   };

//   const totalIncome = records
//     .filter((r) => r.type === "income")
//     .reduce((sum, r) => sum + r.amount, 0);

//   const totalExpense = records
//     .filter((r) => r.type === "expense")
//     .reduce((sum, r) => sum + r.amount, 0);

//   const balance = totalIncome - totalExpense;

//   const expenseByCategory = Object.values(
//     records
//       .filter((r) => r.type === "expense")
//       .reduce((acc, curr) => {
//         acc[curr.category] = acc[curr.category] || { name: curr.category, value: 0 };
//         acc[curr.category].value += curr.amount;
//         return acc;
//       }, {})
//   );

//   const monthlyData = Object.values(
//     records.reduce((acc, curr) => {
//       const month = curr.date.slice(0, 7);
//       acc[month] = acc[month] || { month, income: 0, expense: 0 };
//       acc[month][curr.type] += curr.amount;
//       return acc;
//     }, {})
//   );

//   return (
//     <div className="p-6 grid gap-6 min-h-screen bg-white text-black dark:bg-slate-900 dark:text-white transition-colors">
//       <div className="flex justify-between items-center">
//         <motion.h1 className="text-3xl font-bold">
//           Income & Expense Manager
//         </motion.h1>

//         <Button onClick={() => setDarkMode(!darkMode)}>
//           {darkMode ? "Light Mode" : "Dark Mode"}
//         </Button>
//       </div>

//       <div className="grid md:grid-cols-3 gap-4">
//         <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
//           <CardContent className="p-4">
//             <p>Total Income</p>
//             <h2 className="text-green-500 text-xl">₹ {totalIncome.toLocaleString("en-IN")}</h2>
//           </CardContent>
//         </Card>

//         <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
//           <CardContent className="p-4">
//             <p>Total Expense</p>
//             <h2 className="text-red-500 text-xl">₹ {totalExpense.toLocaleString("en-IN")}</h2>
//           </CardContent>
//         </Card>

//         <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
//           <CardContent className="p-4">
//             <p>Balance</p>
//             <h2 className="text-blue-500 text-xl">₹ {balance.toLocaleString("en-IN")}</h2>
//           </CardContent>
//         </Card>
//       </div>

//       <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
//         <CardContent className="p-4 grid md:grid-cols-5 gap-3">
//           <Select onValueChange={setType} defaultValue="expense">
//             <SelectTrigger className="border border-black dark:border-white bg-white dark:bg-slate-700 dark:text-white">
//               <SelectValue />
//             </SelectTrigger>
//             <SelectContent className="bg-white text-black dark:bg-slate-800 dark:text-white border border-black dark:border-white">
//               <SelectItem value="income">Income</SelectItem>
//               <SelectItem value="expense">Expense</SelectItem>
//             </SelectContent>
//           </Select>

//           <Input
//             placeholder="Category"
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             className="border border-black dark:border-white bg-white dark:bg-slate-700 dark:text-white"
//           />

//           <Input
//             type="number"
//             placeholder="Amount"
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
//             className="border border-black dark:border-white bg-white dark:bg-slate-700 dark:text-white"
//           />

//           <Input
//             type="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             className="border border-black dark:border-white bg-white dark:bg-slate-700 dark:text-white"
//           />

//           <Button onClick={addRecord}>
//             {editingId ? "Update" : "Add"}
//           </Button>
//         </CardContent>
//       </Card>

//       <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
//         <CardContent className="p-4">
//           <h2 className="font-semibold mb-3">Transactions</h2>
//           {records.map((r) => (
//             <div
//               key={r.id}
//               className="flex flex-col md:flex-row md:justify-between md:items-center border-b py-2 gap-2"
//             >
//               <div>
//                 {r.category} ({r.type}) — {r.date}
//               </div>

//               <div className="flex justify-between md:justify-end gap-3">
//                 <span>₹ {r.amount.toLocaleString("en-IN")}</span>

//                 <Button
//                   onClick={() => {
//                     setEditingId(r.id);
//                     setType(r.type);
//                     setCategory(r.category);
//                     setAmount(r.amount);
//                     setDate(r.date);
//                   }}
//                 >
//                   Edit
//                 </Button>

//                 <Button
//                   variant="destructive"
//                   onClick={() => deleteRecord(r.id)}
//                 >
//                   Delete
//                 </Button>
//               </div>
//             </div>
//           ))}
//         </CardContent>
//       </Card>

//       <div className="grid md:grid-cols-2 gap-6">
//         <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
//           <CardContent className="p-4">
//             <h2 className="font-semibold mb-3">Expense by Category</h2>
//             <ResponsiveContainer width="100%" height={300}>
//               <PieChart>
//                 <Pie data={expenseByCategory} dataKey="value" nameKey="name" outerRadius={100}>
//                   {expenseByCategory.map((_, index) => (
//                     <Cell key={index} fill={COLORS[index % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Tooltip formatter={(value) => `₹ ${value.toLocaleString("en-IN")}`} />
//               </PieChart>
//             </ResponsiveContainer>
//           </CardContent>
//         </Card>

//         <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
//           <CardContent className="p-4">
//             <h2 className="font-semibold mb-3">Monthly Summary</h2>
//             <ResponsiveContainer width="100%" height={300}>
//               <BarChart data={monthlyData}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip formatter={(value) => `₹ ${value.toLocaleString("en-IN")}`} />
//                 <Legend />
//                 <Bar dataKey="income" fill="#22c55e" />
//                 <Bar dataKey="expense" fill="#ef4444" />
//               </BarChart>
//             </ResponsiveContainer>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }




import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// ✅ new component imports
import SummaryCards from "./components/SummaryCards";
import FinanceForm from "./components/FinanceForm";
import TransactionsList from "./components/TransactionsList";
import ChartsSection from "./components/ChartsSection";

export default function IncomeExpenseApp() {
  const [records, setRecords] = useState([]);
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  // ✅ load records
  useEffect(() => {
    const saved = localStorage.getItem("finance-records");
    if (saved) setRecords(JSON.parse(saved));
  }, []);

  // ✅ save records
  useEffect(() => {
    localStorage.setItem("finance-records", JSON.stringify(records));
  }, [records]);

  // ✅ dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // ✅ add / update
  const addRecord = () => {
    if (!amount || !category || !date) return;

    if (editingId) {
      setRecords(
        records.map((r) =>
          r.id === editingId
            ? { ...r, type, category, amount: Number(amount), date }
            : r
        )
      );
      setEditingId(null);
    } else {
      const newRecord = {
        id: Date.now(),
        type,
        category,
        amount: Number(amount),
        date,
      };
      setRecords([newRecord, ...records]);
    }

    setAmount("");
    setCategory("");
    setDate("");
  };

  // ✅ delete
  const deleteRecord = (id) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  // ✅ calculations
  const totalIncome = records
    .filter((r) => r.type === "income")
    .reduce((sum, r) => sum + r.amount, 0);

  const totalExpense = records
    .filter((r) => r.type === "expense")
    .reduce((sum, r) => sum + r.amount, 0);

  const balance = totalIncome - totalExpense;

  const expenseByCategory = Object.values(
    records
      .filter((r) => r.type === "expense")
      .reduce((acc, curr) => {
        acc[curr.category] =
          acc[curr.category] || { name: curr.category, value: 0 };
        acc[curr.category].value += curr.amount;
        return acc;
      }, {})
  );

  const monthlyData = Object.values(
    records.reduce((acc, curr) => {
      const month = curr.date.slice(0, 7);
      acc[month] = acc[month] || { month, income: 0, expense: 0 };
      acc[month][curr.type] += curr.amount;
      return acc;
    }, {})
  );

  return (
    <div className="p-6 grid gap-6 min-h-screen bg-white text-black dark:bg-slate-900 dark:text-white transition-colors">
      {/* header */}
      <div className="flex justify-between items-center">
        <motion.h1 className="text-3xl font-bold">
          Income & Expense Manager
        </motion.h1>

        <Button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </Button>
      </div>

      {/* ✅ summary */}
      <SummaryCards
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        balance={balance}
      />

      {/* ✅ form */}
      <FinanceForm
        type={type}
        setType={setType}
        category={category}
        setCategory={setCategory}
        amount={amount}
        setAmount={setAmount}
        date={date}
        setDate={setDate}
        addRecord={addRecord}
        editingId={editingId}
      />

      {/* ✅ transactions */}
      <TransactionsList
        records={records}
        setEditingId={setEditingId}
        setType={setType}
        setCategory={setCategory}
        setAmount={setAmount}
        setDate={setDate}
        deleteRecord={deleteRecord}
      />

      {/* ✅ charts */}
      <ChartsSection
        expenseByCategory={expenseByCategory}
        monthlyData={monthlyData}
      />
    </div>
  );
}