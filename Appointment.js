
const API_BASE_URL = "http://localhost:5000/api";

function getToken() {
    return localStorage.getItem("token");
}

// Book Appointment
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const appointmentData = {
            patientName: document.getElementById("patientName").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            doctor: document.getElementById("doctor").value,
            appointmentDate: document.getElementById("date").value,
            appointmentTime: document.getElementById("time").value,
            reason: document.getElementById("reason").value
        };

        try {
            const response = await fetch(
                `${API_BASE_URL}/appointments`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${getToken()}`
                    },
                    body: JSON.stringify(appointmentData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            alert("Appointment booked successfully!");
            bookingForm.reset();

        } catch (error) {
            alert(error.message || "Booking failed.");
        }
    });
}

// Load My Appointments
async function loadMyAppointments() {
    const container = document.getElementById("appointmentsList");

    if (!container) return;

    try {
        const response = await fetch(
            `${API_BASE_URL}/appointments/my`,
            {
                headers: {
                    "Authorization": `Bearer ${getToken()}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        container.innerHTML = "";

        if (data.appointments.length === 0) {
            container.innerHTML = "<p>No appointments found.</p>";
            return;
        }

        data.appointments.forEach((appointment) => {
            const card = document.createElement("div");
            card.className = "appointment-card";

            const doctorName =
                appointment.doctor?.name || "Doctor";

            card.innerHTML = `
                <h3>${doctorName}</h3>
                <p>Date: ${new Date(appointment.appointmentDate).toLocaleDateString()}</p>
                <p>Time: ${appointment.appointmentTime}</p>
                <p>Status: ${appointment.status}</p>
                <button data-id="${appointment._id}" class="cancel-btn">
                    Cancel Appointment
                </button>
            `;

            container.appendChild(card);
        });

        container.querySelectorAll(".cancel-btn").forEach((button) => {
            button.addEventListener("click", () => {
                cancelAppointment(button.dataset.id);
            });
        });

    } catch (error) {
        container.textContent = error.message;
    }
}

// Cancel Appointment
async function cancelAppointment(id) {
    if (!confirm("Are you sure you want to cancel this appointment?")) {
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/appointments/${id}/cancel`,
            {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${getToken()}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        alert("Appointment cancelled successfully!");
        loadMyAppointments();

    } catch (error) {
        alert(error.message || "Cancellation failed.");
    }
}

document.addEventListener("DOMContentLoaded", loadMyAppointments);
