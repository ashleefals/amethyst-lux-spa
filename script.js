// Set minimum booking date to today

const dateInput = document.getElementById("date");

const today = new Date().toISOString().split("T")[0];

dateInput.min = today;


// Form submission

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(e){

    e.preventDefault();

    const booking = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        service: document.getElementById("service").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        request: document.getElementById("request").value
    };

    // Get existing bookings

    let bookings =
        JSON.parse(localStorage.getItem("spaBookings")) || [];

    bookings.push(booking);

    localStorage.setItem(
        "spaBookings",
        JSON.stringify(bookings)
    );

    // Show popup

    document.getElementById("popup").style.display = "flex";

    // Reset form

    bookingForm.reset();

});


// Close popup

function closePopup(){

    document.getElementById("popup").style.display = "none";

}