import { useMemo, useState } from "react";
import { ButtonGroup, Button, Card } from "react-bootstrap";
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";

const ranges = {
  "5d": 5,
  "10d": 10,
  "30d": 30,
  "1m": 30,
};

function calculateSpendingData(transactions, days) {
  const now = new Date();
  const cutoff = new Date(now);
  cutoff.setDate(now.getDate() - days);

  const grouped = {};

  transactions.forEach((tx) => {
    const txDate = new Date(tx.date);
    if (
      isNaN(txDate.getTime()) ||
      txDate < cutoff ||
      (tx.type !== "credit" && tx.type !== "debit")
    ) return;

    const key = txDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });

    const value = tx.type === "credit" ? tx.amount : -tx.amount;
    grouped[key] = (grouped[key] || 0) + value;
  });

  return Object.entries(grouped).map(([name, value]) => ({ name, value }));
}

export default function SpendingTrend({ transactions }) {
  const [selectedRange, setSelectedRange] = useState("5d");

  const secondaryData = useMemo(() => {
    const days = ranges[selectedRange];
    return calculateSpendingData(transactions, days);
  }, [transactions, selectedRange]);

  

  return (
    <>
      <h5>Spending Trend</h5>
      <ButtonGroup className="mb-2">
        {Object.keys(ranges).map((range) => (
          <Button
            key={range}
            variant={selectedRange === range ? "success" : "outline-success"}
            onClick={() => setSelectedRange(range)}
          >
            {range.toUpperCase()}
          </Button>
        ))}
      </ButtonGroup>

      <Card className="p-3 shadow-sm mb-4">
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={secondaryData}>
            <Line type="monotone" dataKey="value" stroke="#28a745" strokeWidth={2} />
            <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
            <XAxis dataKey="name"  textAnchor="end" interval={0} tickFormatter={(date) => {const d = new Date(date); return d.toLocaleDateString("en-IN", {day: "2-digit",month: "short",}); }}/>

            <YAxis />
            <Tooltip formatter={(value) => `$${Math.abs(value)}`} />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </>
  );
}
