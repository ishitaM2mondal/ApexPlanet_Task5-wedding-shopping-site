// Contact form submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const message = document.getElementById("formMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();

    if(name === "" || email === "" || msg === "") {
      message.textContent = "Please fill in all fields!";
      message.style.color = "red";
      return;
    }

    // Optional: you can send this data to backend here
    message.style.color = "lightgreen";
    message.textContent = `Thank you ${name}, your message has been sent!`;

    // Clear form
    form.reset();
  });
});
