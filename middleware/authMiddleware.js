const { json } = require("express");
const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET;

function protect(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startWith("Bearer")) {
    return res.status(401).jsom({ error: "No token provided" });
  }
  const token = authHeader.split("")[1];

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

module.exports = protect;
