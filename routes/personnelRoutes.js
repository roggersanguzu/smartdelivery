const express = require("express");
const router = express.Router();
const personnelController = require("../controllers/personnelController");
const {
  ensureAuthenticated,
  ensureRole,
} = require("../middleware/authMiddleware");

router.get(
  "/dashboard",
  ensureAuthenticated,
  ensureRole("personnel"),
  personnelController.getDashboard
);
router.post(
  "/update/:id",
  ensureAuthenticated,
  ensureRole("personnel"),
  personnelController.updateStatus
);

module.exports = router;
