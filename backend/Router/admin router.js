
const express = require("express");

const router = express.Router();

const {
    getDashboardStats,
    getAllAppointments,
    updateAppointmentStatus
} = require("../controllers/adminController");

const {
    protect,
    adminOnly
} = require("../middleware/auth");

// Protect all admin routes
router.use(protect, adminOnly);

// Dashboard statistics
router.get("/dashboard", getDashboardStats);

// View all appointments
router.get("/appointments", getAllAppointments);

// Approve or reject appointment
router.put("/appointments/:id/status", updateAppointmentStatus);

module.exports = router;
