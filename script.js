let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("result");

    if (name === "" || email === "" || message === "") {
        result.innerHTML = "Please fill in all fields";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        result.innerHTML = "Please enter a valid email";
        return;
    }

    result.innerHTML = "Your message has been sent successfully!";

    form.reset();

});