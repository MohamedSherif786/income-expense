import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function FinanceForm({
  type,
  setType,
  category,
  setCategory,
  amount,
  setAmount,
  date,
  setDate,
  addRecord,
  editingId,
}) {
  return (
    <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
      <CardContent className="p-4 grid md:grid-cols-5 gap-3">
        <Select onValueChange={setType} defaultValue="expense">
          <SelectTrigger className="border border-black dark:border-white bg-white dark:bg-slate-700 dark:text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-white text-black dark:bg-slate-800 dark:text-white border border-black dark:border-white">
            <SelectItem value="income">Income</SelectItem>
            <SelectItem value="expense">Expense</SelectItem>
          </SelectContent>
        </Select>

        <Input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-black dark:border-white bg-white dark:bg-slate-700 dark:text-white"
        />

        <Input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border border-black dark:border-white bg-white dark:bg-slate-700 dark:text-white"
        />

        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border border-black dark:border-white bg-white dark:bg-slate-700 dark:text-white"
        />

        <Button onClick={addRecord}>
          {editingId ? "Update" : "Add"}
        </Button>
      </CardContent>
    </Card>
  );
}