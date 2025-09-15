const express = require("express");
const cors = require("cors");
const { sequelize } = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

// Basic health
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Start server after DB sync
const PORT = process.env.PORT || 5000;
(async () => {
  try {
    await sequelize.sync();
    console.log("Database synced");
    app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start server:", err);
  }
})();
