const express = require("express");
const {
  signup,
  login,
  superAdminLogin,
} = require("../controllers/authController");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/super-admin/login", superAdminLogin);

module.exports = router;