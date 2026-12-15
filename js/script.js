const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    console.log("Contact form submitted");
    alert("Thanks! Your message was sent.");
  });
}
