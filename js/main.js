// main.js runs on every page: burger menu + dark mode

var burger = document.getElementById("burger");
var menu = document.getElementById("menu");
var themeButton = document.getElementById("theme");

burger.addEventListener("click", function () {
  var isOpen = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", isOpen);
});
themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
