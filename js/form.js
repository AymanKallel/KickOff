// form.js runs on the contact page only: check the form

var form = document.getElementById("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();

  var allGood = true;

  document.getElementById("e-name").textContent = "";
  document.getElementById("e-email").textContent = "";
  document.getElementById("e-message").textContent = "";
  document.getElementById("success").textContent = "";

  if (name.length < 2) {
    document.getElementById("e-name").textContent = "Enter your name (2 characters minimum).";
    allGood = false;
  }

  var at = email.indexOf("@");
  var dot = email.lastIndexOf(".");
  if (at < 1 || dot < at + 2 || dot === email.length - 1) {
    document.getElementById("e-email").textContent = "Enter a valid email, like name@example.com.";
    allGood = false;
  }

  if (message.length < 10) {
    document.getElementById("e-message").textContent = "Write at least 10 characters.";
    allGood = false;
  }

  if (allGood === true) {
    document.getElementById("success").textContent = "Message sent. Thank you!";
    form.reset();
  }
});
