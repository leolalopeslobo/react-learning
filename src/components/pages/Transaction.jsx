import React from "react";

const transactions = [
  { id: 1, date: "2025-06-15", description: "Groceries", amount: -50 },
  { id: 2, date: "2025-06-14", description: "Salary", amount: 1500 },
  { id: 3, date: "2025-06-13", description: "Electricity Bill", amount: -75 },
  { id: 4, date: "2025-06-12", description: "Netflix", amount: -15 },
];

const Transactions = () => {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Transaction History</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Description</th>
            <th style={thStyle}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(txn => (
            <tr key={txn.id}>
              <td style={tdStyle}>{txn.date}</td>
              <td style={tdStyle}>{txn.description}</td>
              <td style={{ ...tdStyle, color: txn.amount < 0 ? "red" : "green" }}>
                {txn.amount < 0 ? `-₹${Math.abs(txn.amount)}` : `₹${txn.amount}`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const thStyle = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "left",
};

const tdStyle = {
  border: "1px solid #ddd",
  padding: "10px",
};

export default Transactions;
