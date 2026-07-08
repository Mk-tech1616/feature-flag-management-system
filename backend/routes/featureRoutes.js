const express = require("express");
const {
  createFeature,
  getFeatures,
  updateFeature,
  deleteFeature,
  checkFeature,
} = require("../controllers/featureController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/", protect, authorize("ORG_ADMIN", "SUPER_ADMIN"), createFeature);
router.get("/", protect, getFeatures);
router.put("/:id", protect, authorize("ORG_ADMIN", "SUPER_ADMIN"), updateFeature);
router.delete("/:id", protect, authorize("ORG_ADMIN", "SUPER_ADMIN"), deleteFeature);

router.post("/check", checkFeature);

module.exports = router;