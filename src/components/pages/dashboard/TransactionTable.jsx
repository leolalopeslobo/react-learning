import { useState } from "react";
import { Table, Button, ButtonGroup, Row, Col, Card } from "react-bootstrap";

const TransactionsTable = ({ transactions,transactionsPerPage }) => {
  const [currentPage, setCurrentPage] = useState(1);
//   const transactionsPerPage = 15;

  const indexOfLast = currentPage * transactionsPerPage;
  const indexOfFirst = indexOfLast - transactionsPerPage;
  const currentTransactions = transactions.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(transactions.length / transactionsPerPage);

  const goToPage = (pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPages) {
      setCurrentPage(pageNum);
    }
  };

  return (
    <Row>
      <Col xs={12} md={12} className="mb-4">
        <h5>Transaction History</h5>
        <Card className="p-3 shadow-sm">
          <Table responsive bordered hover size="sm">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Balance</th>
                <th>Mode</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {currentTransactions.map((tx, index) => (
                <tr key={index}>
                  <td>
                    {new Date(tx.date).toLocaleString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                      hour12: true,
                    })}
                  </td>
                  <td
                    style={{
                      color: tx.type === "credit" ? "green" : "red",
                      textTransform: "capitalize",
                    }}
                  >
                    {tx.type}
                  </td>
                  <td style={{ color: tx.type === "credit" ? "green" : "red" }}>
                    {tx.type === "credit" ? "+" : "-"}${tx.amount}
                  </td>
                  <td>${tx.balance}</td>
                  <td>{tx.mode}</td>
                  <td>{tx.description}</td>
                </tr>
              ))}
            </tbody>
          </Table>

          {/* Pagination Controls */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <Button
              variant="outline-success"
              size="sm"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline-success"
              size="sm"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </Card>
      </Col>
    </Row>
  );
};

export default TransactionsTable;
