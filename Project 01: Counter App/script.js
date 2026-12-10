let count = 0;

//increase
const counterDisplay = document.getElementById("count");

function increaseCount() {
  count++;
  counterDisplay.textContent = count;
}

document.getElementById("increase").addEventListener("click", increaseCount);

//decrease
function decreaseCount() {
  count--;
  counterDisplay.textContent = count;
}

document.getElementById("decrease").addEventListener("click", decreaseCount);

//reset
function resetCount() {
  count = 0;
  counterDisplay.textContent = count;
}

document.getElementById("reset").addEventListener("click", resetCount);
