const form = document.getElementById("contactForm");

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const result = document.getElementById("result");

  if (!name || !email || !message) {
    result.textContent = "Please fill in all fields.";
    return;
  }

  const subject = encodeURIComponent("Message from " + name + " - Fire & Crust");
  const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
  result.textContent = "Your email app will open so you can send the message.";
  window.location.href = "mailto:contact@fireandcrust.example?subject=" + subject + "&body=" + body;
});