const express = require("express");
const cors = require("cors");
const organizationRoutes = require("./routes/organizationRoutes");
const featureRoutes = require("./routes/featureRoutes");
const authRoutes = require("./routes/authRoutes");
const app = express();


app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("🚀 Feature Flag API is running...");
});
app.use("/api/features", featureRoutes);
app.use("/api/organizations", organizationRoutes);
app.use("/api/auth", authRoutes);
module.exports = app;