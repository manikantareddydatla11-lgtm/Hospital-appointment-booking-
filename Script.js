
// CarePoint - Main JavaScript File

// Display website welcome message
function showWelcome() {
    console.log("Welcome to CarePoint Doctor Appointment Booking Website!");
}

// Check appointment date
function validateAppointmentDate(date) {
    const selectedDate = new Date(date);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        alert("Please select today or a future date.");
        return false;
    }

    return true;
}

// Display success message
function showMessage(message) {
    alert(message);
}

// Logout function
function logout() {
    alert("Logout feature will be connected with backend.");
}

// Run welcome message
showWelcome();
