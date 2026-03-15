const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const taskRoutes = require("./routes/taskRoute");

app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});