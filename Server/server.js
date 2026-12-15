
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const taskRoutes = require("./routes/taskRoutes");
const authRouter = require("./routes/authRouter");

const {
  notFound,
  errorHandler
} = require("./middleware/errorMiddleware");

const app = express();

// Enable CORS
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the To-Do List API!",
    status: "Server is running successfully"
  });
});

// Authentication routes
app.use("/api/auth", authRouter);

// Task API routes
app.use("/api/tasks", taskRoutes);

// Handle routes that do not exist
app.use(notFound);

// Global error handling
app.use(errorHandler);

// Connect database and start server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5001;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
