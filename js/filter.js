// filter.js runs on the scores page only: show or hide matches

var buttons = document.querySelectorAll(".filter");
var matches = document.querySelectorAll(".match");

for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    var wanted = this.dataset.status;

    for (var j = 0; j < matches.length; j++) {
      var status = matches[j].dataset.status;

      if (wanted === "all" || status === wanted) {
        matches[j].classList.remove("hidden");
      } else {
        matches[j].classList.add("hidden");
      }
    }
  });
}
