const express = require("express");
const router = express.Router();
const managerController = require("../controllers/managerController");
const {
  ensureAuthenticated,
  ensureRole,
} = require("../middleware/authMiddleware");

router.get(
  "/dashboard",
  ensureAuthenticated,
  ensureRole("manager"),
  managerController.getDashboard
);
router.get(
  "/assign",
  ensureAuthenticated,
  ensureRole("manager"),
  managerController.assignDelivery
);
router.post(
  "/assign",
  ensureAuthenticated,
  ensureRole("manager"),
  managerController.postAssignDelivery
);

module.exports = router;
