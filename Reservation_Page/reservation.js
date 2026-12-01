const reservationForm = document.getElementById("reservationForm");
const reservationDate = document.getElementById("date");
const formMessage = document.getElementById("formMessage");

// Prevent customers from selecting a date in the past.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .split("T")[0];

reservationDate.min = localToday;

reservationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const selectedDate = reservationDate.value;
  const selectedTime = document.getElementById("time").value;
  const guests = document.getElementById("guests").value;

  if (selectedDate < localToday) {
    formMessage.textContent = "Please choose today or a future date.";
    formMessage.classList.add("error");
    return;
  }

  formMessage.classList.remove("error");
  formMessage.textContent =
    "Thank you, " + fullName + "! Your table request for " +
    selectedDate + " at " + selectedTime +
    " for " + guests + " guest(s) has been received.";

  reservationForm.reset();
  reservationDate.min = localToday;
});
