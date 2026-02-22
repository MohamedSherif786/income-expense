import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function SummaryCards({ totalIncome, totalExpense, balance }) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
        <CardContent className="p-4">
          <p>Total Income</p>
          <h2 className="text-green-500 text-xl">
            ₹ {totalIncome.toLocaleString("en-IN")}
          </h2>
        </CardContent>
      </Card>

      <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
        <CardContent className="p-4">
          <p>Total Expense</p>
          <h2 className="text-red-500 text-xl">
            ₹ {totalExpense.toLocaleString("en-IN")}
          </h2>
        </CardContent>
      </Card>

      <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
        <CardContent className="p-4">
          <p>Balance</p>
          <h2 className="text-blue-500 text-xl">
            ₹ {balance.toLocaleString("en-IN")}
          </h2>
        </CardContent>
      </Card>
    </div>
  );
}