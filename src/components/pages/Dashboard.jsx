import { useState,useEffect } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { LineChart, Line, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "bootstrap/dist/css/bootstrap.min.css";
import fetchAPI from "../../utilities/Fetch";
import GetSession from "../shared/GetSession";
import SpendingTrend from "./dashboard/SpendingTrend";
import TransactionsTable from "./dashboard/TransactionTable";
import Sidebar from "../shared/sidebar";



const secondaryData = [
  { name: "Jan", value: 200 },
  { name: "Feb", value: 100 },
  { name: "Mar", value: 300 },
  { name: "Apr", value: 400 },
  { name: "May", value: 350 },
];
// Time filters

const menuItems = [
  { label: "Home", path: "/dashboard" },
  { label: "Transactions", path: "/transactions" },
  // { label: "Reports", path: "/reports" },
  // { label: "Settings", path: "/settings" },
];

const Dashboard = () => {
  const [lastLogin, setLastLogin] = useState(null);
  const [loginData, setLoginData] = useState([]);
  const [accountBalance, setAccountBalance] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [totalCredit, setTotalCredit] = useState(0);
  const [totalDebit, setTotalDebit] = useState(0);
  const [selectedMenu, setSelectedMenu] = useState("Home");
  const sessionD=GetSession();
  const userId=sessionD?.user?.id;
  useEffect(() => {
    const fetchLastLogin = async () => {
      try {
        const response = await fetchAPI({
          method: "GET",
          url: `logs/last-login/${userId}`,
        });

        
        if (response?.status === 200 && Array.isArray(response.data?.loginTimestamps)) {
          const timestamps = response.data.loginTimestamps;
  
          // Set the most recent login
          const latestLogin = timestamps.length > 0 ? new Date(timestamps[0]) : null;
          if (latestLogin && !isNaN(latestLogin.getTime())) {
            const formattedDate = latestLogin.toLocaleString();
            setLastLogin(formattedDate);
          }
  
          // Format for chart
          const loginChartData = timestamps.map((ts, index) => ({
            date: new Date(ts).toLocaleDateString(), // e.g., "6/14/2025"
            count: 1, // each login counts as 1
          }));
  
          // Optional: Group by date
          const grouped = loginChartData.reduce((acc, { date, count }) => {
            acc[date] = (acc[date] || 0) + count;
            return acc;
          }, {});
  
          const formatted = Object.entries(grouped).map(([date, count]) => ({
            date,
            count,
          }));
  
          setLoginData(formatted);
        } else {
          console.error("loginTimestamps array missing in response");
        }
      } catch (err) {
        console.error("Failed to fetch last login:", err);
      }
    };
  
    if (userId) fetchLastLogin();
  }, [userId]);



// 2️⃣ Fetch Transactions
useEffect(() => {
  const fetchTransactions = async () => {
    try {
      const response = await fetchAPI({
        method: "GET",
        url: `transactions/user/${userId}`,
      });

      if (response?.status === 200 ) {
        const formatted = response.data.map((tx) => ({
          date: new Date(tx.timestamp), // Make sure it's a Date object
          type: tx.type,
          amount: tx.amount,
          balance: tx.balanceAfterTransaction,
          mode: tx.mode,
          description: tx.description,
        }));
        
        const sorted = [...formatted].sort((a, b) => b.date - a.date);
        const latestBalance = sorted.length > 0 ? sorted[0].balance : 0;
        
        const credits = formatted.filter(tx => tx.type.toUpperCase() === "CREDIT")
          .reduce((sum, tx) => sum + tx.amount, 0);

        const debits = formatted.filter(tx => tx.type.toUpperCase() === "DEBIT")
          .reduce((sum, tx) => sum + tx.amount, 0);

        setTotalCredit(credits);
        setTotalDebit(debits);
       

          setTransactions(formatted);
          setAccountBalance(latestBalance); 
      } else {
        console.error("Transaction data missing or invalid");
      }
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
    }
  };

  if (userId) fetchTransactions();
}, [userId]);
  


  return (
    <Container fluid className="d-flex flex-column flex-md-row p-0">
      {/* Sidebar */}
   

      {/* Main Content */}
      <div className="flex-grow-1 p-4">
        <Row className="mb-4">
          {[
            { title: "Account Balance", value: accountBalance !== null ? `$${accountBalance.toLocaleString()}` : "Loading..." },
            { title: "Total Credit", value: `$${totalCredit.toLocaleString()}` },
            { title: "Total Debit", value: `$${totalDebit.toLocaleString()}` },
            { title: "Previous Login", value: lastLogin || "Loading..." },
          ].map((card, idx) => (
            <Col xs={6} md={3} key={idx} className="mb-3">
              <Card className="text-center p-2 shadow-sm" style={{ minHeight: "80px" }}>
                <Card.Body>
                  <Card.Title style={{ fontSize: "14px" }}>{card.title}</Card.Title>
                  <Card.Text style={{ fontSize: "16px", fontWeight: "bold" }}>{card.value}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row>
          <Col xs={12} md={12} className="mb-4">
            <TransactionsTable transactions={transactions} transactionsPerPage={12} />

          </Col>
          
        </Row>




        <Row>
          <Col>
          <SpendingTrend transactions={transactions} />


     

            <h5>Growth Analysis</h5>
            <Card className="p-3 shadow-sm">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={secondaryData}>
                  <Line type="monotone" dataKey="value" stroke="#ffc107" strokeWidth={2} />
                  <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Col>
          
         
        </Row>


         {/* ✅ Add Login Activity Row BELOW */}
         <Row>
  <Col xs={12} md={12} className="mb-4 mt-4">
    <h5>Login Activity</h5>
    <Card className="p-3 shadow-sm">
  <ResponsiveContainer width="100%" height={250}>
    <BarChart data={loginData} barSize={60}>
      <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
      <XAxis dataKey="date" />
      <YAxis allowDecimals={false} />
      <Tooltip />
      <Bar dataKey="count" fill="#17a2b8" />
      <Line type="monotone" dataKey="count" stroke="#0056b3" strokeWidth={2} dot={{ r: 3 }} />
    </BarChart>
  </ResponsiveContainer>
</Card>

  </Col>
</Row>


        
      </div>
    </Container>
  );
};

export default Dashboard;
