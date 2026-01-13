const express = require("express");
const router = express.Router();

router.post("/data", (req, res) => {
  const { email, password } = req.body;

  // Email validation
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({
      message: "Invalid email address",
    });
  }

  // Password validation
  if (!password || password.length < 8) {
    return res.status(400).json({
      message: "Password must be at least 8 characters",
    });
  }

  // Success
  return res.status(200).json({
    message: "Data is valid",
  });
});

module.exports = router;
