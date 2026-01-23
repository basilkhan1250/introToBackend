const express = require("express");
const cors = require("cors");
const { route } = require("./routes/userRoutes");

const app = express();
const PORT = 5000;

// middleware
app.use(cors());
app.use(express.json());


// routes
const userRoutes = require("./routes/userRoutes")
app.use("/api", userRoutes);

// test route
app.get("/api/hello", (req, res) => {
  res.send("Hello from backend 🚀");
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
