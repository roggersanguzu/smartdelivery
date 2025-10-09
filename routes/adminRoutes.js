const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const {
  ensureAuthenticated,
  ensureRole,
} = require("../middleware/authMiddleware");

router.get(
  "/dashboard",
  ensureAuthenticated,
  ensureRole("admin"),
  adminController.getDashboard
);
router.post(
  "/add-manager",
  ensureAuthenticated,
  ensureRole("admin"),
  adminController.addManager
);
router.post(
  "/add-admin",
  ensureAuthenticated,
  ensureRole("admin"),
  adminController.addAdmin
);
router.get(
  "/delete/:id",
  ensureAuthenticated,
  ensureRole("admin"),
  adminController.deleteUser
);

module.exports = router;
