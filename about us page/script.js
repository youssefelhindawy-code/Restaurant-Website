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

  result.textContent = "The contact form is a demo. It needs a server or form service to send messages.";
});