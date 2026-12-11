let count = 0;

const displayCount = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");

function updateCountDisplay() {
  displayCount.textContent = count;

  if (count > 0) {
    displayCount.style.color = "green";
  } else if (count < 0) {
    displayCount.style.color = "red";
  } else {
    displayCount.style.color = "black";
  }
  increaseBtn.disabled = count >= 20;
  decreaseBtn.disabled = count <= -20;
}

// Function to increase the count

function increaseCount() {
  if (count < 20) {
    count++;
  }
  updateCountDisplay();
}

document.getElementById("increase").addEventListener("click", increaseCount);

// Function to decrease the count

function decreaseCount() {
  if (count > -20) {
    count--;
  }
  updateCountDisplay();
}

document.getElementById("decrease").addEventListener("click", decreaseCount);

// Function to reset the count

function resetCount() {
  count = 0;
  updateCountDisplay();
}

document.getElementById("reset").addEventListener("click", resetCount);
