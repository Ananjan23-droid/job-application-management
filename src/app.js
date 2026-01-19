const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());

const jobRoutes = require("./routes/jobRoutes");
app.use("/api/jobs", jobRoutes);

app.get("/", (req, res) => {
  res.send("Job Application Management API is running");
});

module.exports = app;
