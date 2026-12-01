
const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        specialization: {
            type: String,
            required: true
        },

        experience: {
            type: Number,
            required: true
        },

        qualification: {
            type: String,
            required: true
        },

        consultationFee: {
            type: Number,
            required: true
        },

        availableDays: {
            type: [String],
            default: []
        },

        availableTime: {
            type: String,
            default: "10:00 AM - 5:00 PM"
        },

        image: {
            type: String,
            default: ""
        },

        isAvailable: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Doctor", doctorSchema);
