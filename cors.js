export default function cors(req, res, next) {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173"); // must match frontend
  res.header("Access-Control-Allow-Credentials", "true");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
}