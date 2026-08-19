import express from "express";
import usersRouter from "./routes/users.js";

import logger from "./middleware/logger.js";
import myCors from "./middleware/myCors.js";

import studentRouter from "./routes/student.js";
// import studentRouter from "./routes/student2.js";

const app = express();
const PORT = 3000;

// Middleware for JSON requests
app.use(express.json());

// Apply the logger middleware to all routes
app.use(logger);
app.use(myCors("http://localhost:5173"));

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Express Router demonstration",
  });
});

// Mount the users router
app.use("/users", usersRouter);

app.use("/students", studentRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
