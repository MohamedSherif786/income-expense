import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TransactionsList({
  records,
  setEditingId,
  setType,
  setCategory,
  setAmount,
  setDate,
  deleteRecord,
}) {
  return (
    <Card className="bg-white dark:bg-slate-800 border border-black dark:border-white">
      <CardContent className="p-4">
        <h2 className="font-semibold mb-3">Transactions</h2>

        {records.map((r) => (
          <div
            key={r.id}
            className="flex flex-col md:flex-row md:justify-between md:items-center border-b py-2 gap-2"
          >
            <div>
              {r.category} ({r.type}) — {r.date}
            </div>

            <div className="flex justify-between md:justify-end gap-3">
              <span>₹ {r.amount.toLocaleString("en-IN")}</span>

              <Button
                onClick={() => {
                  setEditingId(r.id);
                  setType(r.type);
                  setCategory(r.category);
                  setAmount(r.amount);
                  setDate(r.date);
                }}
              >
                Edit
              </Button>

              <Button
                variant="destructive"
                onClick={() => deleteRecord(r.id)}
              >
                Delete
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}