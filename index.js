require("dotenv").config();
const express = require("express");
const authRoutes = require("./routes/auth");
const project = require("./middleware/authMiddleware");

const app = express();
app.use(express.json());

app.use("/auth", authRoutes);

app.get("/profile", project, (req, res) => {
  res.json({
    message: "This is your profile",
    user: req.user,
  });
});

app.get("/dashboard", project, (req, res) => {
  res.json({
    message: `Welcome to the dashboard, user ${req.user.userId}`,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
