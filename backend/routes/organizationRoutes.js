const express = require("express");
const {
  createOrganization,
  getOrganizations,
} = require("../controllers/organizationController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/", protect, authorize("SUPER_ADMIN"), createOrganization);
router.get("/", protect, authorize("SUPER_ADMIN"), getOrganizations);

module.exports = router;