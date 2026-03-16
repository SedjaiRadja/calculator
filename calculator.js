const display = document.querySelector(".input-js-display");
function calcul(input) {
  display.value += input;
}
function clearDisplay() {
  display.value = "";
}
function somme() {
  display.value = eval(display.value);
}
