let a = 0;

function plus() {
  a++;
  updateDisplay();
}

function minus() {
  a--;
  updateDisplay();
}

function delet() {
  a = 0;
  updateDisplay();
}

function updateDisplay() {
  document.getElementById("para").innerHTML = a;
  if (a > 0) {
    document.getElementById("para").style.color = "#2ecc71";
  } else if (a < 0) {
    document.getElementById("para").style.color = "#e74c3c";
  } else {
    document.getElementById("para").style.color = "#2c3e50";
  }
}
