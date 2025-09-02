import jsonServer from "json-server";
import corsMiddleware from "./cors.js";

const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.use(corsMiddleware); // custom CORS first
server.use(middlewares);
server.use(router);

server.listen(5000, () => {
  console.log("JSON Server running on http://localhost:5000");
});
