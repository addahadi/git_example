let count = 0;

const button = document.getElementById("btn");
const countText = document.getElementById("count");

button.addEventListener("click", function () {
  count++;
  countText.textContent = count;
});
