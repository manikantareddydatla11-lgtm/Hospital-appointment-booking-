
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

// Book appointment
const bookAppointment = async (req, res) => {
    try {
        const {
            doctor,
            patientName,
            email,
            phone,
            appointmentDate,
            appointmentTime,
            reason
        } = req.body;

        if (
            !doctor ||
            !patientName ||
            !email ||
            !phone ||
            !appointmentDate ||
            !appointmentTime ||
            !reason
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all appointment details."
            });
        }

        const selectedDoctor = await Doctor.findOne({
            _id: doctor,
            isAvailable: true
        });

        if (!selectedDoctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found or unavailable."
            });
        }

        const selectedDate = new Date(appointmentDate);

        if (isNaN(selectedDate.getTime()) ||
            selectedDate <= new Date()) {
            return res.status(400).json({
                success: false,
                message: "Please select a future appointment date."
            });
        }

        const appointment = await Appointment.create({
            patient: req.user._id,
            doctor,
            patientName,
            email,
            phone,
            appointmentDate: selectedDate,
            appointmentTime,
            reason
        });

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully!",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get logged-in user's appointments
const getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({
            patient: req.user._id
        })
        .populate("doctor", "name specialization")
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Cancel own appointment
const cancelAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findOne({
            _id: req.params.id,
            patient: req.user._id
        });

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found."
            });
        }

        if (appointment.status !== "pending") {
            return res.status(400).json({
                success: false,
                message: "Only pending appointments can be cancelled."
            });
        }

        appointment.status = "cancelled";
        await appointment.save();

        res.status(200).json({
            success: true,
            message: "Appointment cancelled successfully."
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    bookAppointment,
    getMyAppointments,
    cancelAppointment
};
