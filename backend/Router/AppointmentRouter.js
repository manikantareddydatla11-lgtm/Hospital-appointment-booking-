
const express = require("express");

const router = express.Router();

const {
    bookAppointment,
    getMyAppointments,
    cancelAppointment
} = require("../controllers/appointmentController");

const { protect } = require("../middleware/auth");

// Book a new appointment
router.post("/", protect, bookAppointment);

// View logged-in user's appointments
router.get("/my", protect, getMyAppointments);

// Cancel an appointment
router.put("/:id/cancel", protect, cancelAppointment);

module.exports = router;
