// ==========================================
// PART 1: HTML Elements Select করা
// ==========================================

// Calculator-এর result এবং expression display select করছি
const result = document.querySelector(".result");
const expression = document.querySelector(".expression");

// Calculator-এর সব button select করছি
const buttons = document.querySelectorAll(".buttons button");

// ==========================================
// PART 2: Important Variables
// ==========================================

// প্রথম সংখ্যা রাখার জন্য
let firstNumber = "";

// কোন mathematical operator ব্যবহার হবে সেটি রাখার জন্য
let operator = "";

// বর্তমানে যে সংখ্যা input দেওয়া হচ্ছে সেটি রাখার জন্য
let currentNumber = "";

// ==========================================
// PART 3: Calculator Clear Function
// ==========================================

function clearCalculator() {
  // সব variable reset করছি
  firstNumber = "";
  operator = "";
  currentNumber = "";

  // Display আগের অবস্থায় ফিরিয়ে নিচ্ছি
  result.textContent = "0";
  expression.textContent = "";
}

// ==========================================
// PART 4: Result Format Function
// ==========================================

function formatResult(number) {
  // Result যদি Infinity বা NaN হয়, তাহলে null return করবে
  if (!Number.isFinite(number)) {
    return null;
  }

  // দশমিকের পর সর্বোচ্চ ১২ ঘর রাখবে
  // অপ্রয়োজনীয় zero বাদ দিয়ে string হিসেবে return করবে
  return Number.parseFloat(number.toFixed(12)).toString();
}

// ==========================================
// PART 5: Calculation Function
// ==========================================

function calculate(first, operation, second) {
  // String number-কে Number-এ convert করছি
  const firstValue = Number(first);
  const secondValue = Number(second);

  // শূন্য দিয়ে ভাগ করা যাবে না
  if (operation === "÷" && secondValue === 0) {
    return "Cannot divide by zero";
  }

  // Calculation-এর result রাখার variable
  let answer;

  // Addition
  if (operation === "+") {
    answer = firstValue + secondValue;

    // Subtraction
  } else if (operation === "−") {
    answer = firstValue - secondValue;

    // Multiplication
  } else if (operation === "×") {
    answer = firstValue * secondValue;

    // Division
  } else if (operation === "÷") {
    answer = firstValue / secondValue;

    // কোনো valid operator না হলে null return করবে
  } else {
    return null;
  }

  // Result format করে return করছি
  return formatResult(answer);
}

// ==========================================
// PART 6: Operator Handle Function
// ==========================================

function handleOperator(nextOperator) {
  // কোনো সংখ্যাই input না দেওয়া থাকলে error message দেখাবে
  if (currentNumber === "" && firstNumber === "") {
    expression.textContent = "Enter a number";
    return;
  }

  // আগে থেকেই operator থাকলে এবং নতুন number input দেওয়া থাকলে
  // আগের calculation সম্পন্ন করবে
  if (operator && currentNumber !== "") {
    const answer = calculate(firstNumber, operator, currentNumber);

    // Calculation invalid হলে অথবা zero দিয়ে ভাগ করলে
    if (answer === null || answer === "Cannot divide by zero") {
      result.textContent = answer || "Invalid calculation";

      expression.textContent = "";

      // Calculator-এর সব variable reset করবে
      firstNumber = "";
      operator = "";
      currentNumber = "";

      return;
    }

    // আগের calculation-এর result-কে নতুন firstNumber বানাবে
    firstNumber = answer;
  } else if (currentNumber !== "") {
    // প্রথম operator চাপলে currentNumber-কে firstNumber বানাবে
    firstNumber = currentNumber;
  }

  // নতুন operator save করবে
  operator = nextOperator;

  // পরবর্তী number input-এর জন্য currentNumber খালি করবে
  currentNumber = "";

  // Display-তে প্রথম সংখ্যা এবং operator দেখাবে
  expression.textContent = firstNumber + " " + operator;
}

// ==========================================
// PART 7: Equal Button Handle Function
// ==========================================

function handleEquals() {
  // প্রয়োজনীয় কোনো value খালি থাকলে calculation করবে না
  if (firstNumber === "" || operator === "" || currentNumber === "") {
    expression.textContent = "Enter a number";
    return;
  }

  // Calculation function call করে result নিচ্ছি
  const answer = calculate(firstNumber, operator, currentNumber);

  // Calculation invalid হলে অথবা zero দিয়ে ভাগ করলে
  if (answer === null || answer === "Cannot divide by zero") {
    result.textContent = answer || "Invalid calculation";

    expression.textContent = "";

    // Current number reset করবে
    currentNumber = "";
  } else {
    // Display-তে সম্পূর্ণ calculation দেখাবে
    expression.textContent =
      firstNumber + " " + operator + " " + currentNumber + " =";

    // Result display করবে
    result.textContent = answer;

    // পরবর্তী calculation-এর জন্য result-কে currentNumber বানাবে
    currentNumber = answer;
  }

  // Calculation শেষ, তাই firstNumber এবং operator reset
  firstNumber = "";
  operator = "";
}

// ==========================================
// PART 8: Main Input Handler Function
// ==========================================

function handleInput(input) {
  // AC button: Calculator clear করবে
  if (input === "AC") {
    clearCalculator();

    // DEL button: শেষ digit delete করবে
  } else if (input === "DEL") {
    currentNumber = currentNumber.slice(0, -1);

    // Number খালি হলে display-তে 0 দেখাবে
    result.textContent = currentNumber || "0";

    // Mathematical operator buttons
  } else if (input === "+" || input === "−" || input === "×" || input === "÷") {
    // Operator handle function call
    handleOperator(input);

    // Equal অথবা Enter button
  } else if (input === "=" || input === "Enter") {
    // Calculation সম্পন্ন করবে
    handleEquals();

    // Percentage button
  } else if (input === "%") {
    // Current number খালি না থাকলে percentage calculate করবে
    if (currentNumber !== "") {
      // Percentage বের করার নিয়ম: Number / 100
      const percentage = formatResult(Number(currentNumber) / 100);

      // Result valid হলে update করবে
      if (percentage !== null) {
        currentNumber = percentage;
        result.textContent = currentNumber;
      }
    } else {
      // Number input না থাকলে message দেখাবে
      expression.textContent = "Enter a number";
    }

    // Decimal button
  } else if (input === ".") {
    // একটি number-এর মধ্যে একটির বেশি decimal দেওয়া যাবে না
    if (!currentNumber.includes(".")) {
      // Number খালি থাকলে 0. দিয়ে শুরু করবে
      // অন্যথায় শেষে decimal যোগ করবে
      currentNumber = currentNumber === "" ? "0." : currentNumber + ".";

      // Display update করবে
      result.textContent = currentNumber;
    }

    // Number buttons: 0 থেকে 9
  } else if (/^\d$/.test(input)) {
    // আগের result যদি division error হয়, তাহলে calculator clear করবে
    if (result.textContent === "Cannot divide by zero") {
      clearCalculator();
    }

    // নতুন digit currentNumber-এর শেষে যোগ করবে
    currentNumber = currentNumber + input;

    // Display update করবে
    result.textContent = currentNumber;
  }
}

// ==========================================
// PART 9: Mouse Click Event
// ==========================================

// প্রতিটি button-এর জন্য loop চালাচ্ছি
buttons.forEach(function (button) {
  // Button-এ click event যোগ করছি
  button.addEventListener("click", function () {
    // কোন button click হয়েছে তার text handleInput-এ পাঠাচ্ছি
    handleInput(button.textContent);
  });
});

// ==========================================
// PART 10: Keyboard Support
// ==========================================

// Keyboard-এর key press detect করবে
document.addEventListener("keydown", function (event) {
  // Keyboard-এর কিছু symbol-কে calculator-এর operator-এ convert করছি
  const keyboardInput = {
    "*": "×",
    "/": "÷",
    "-": "−",
  };

  // Keyboard থেকে 0-9 অথবা decimal press করলে
  if (/^\d$/.test(event.key) || event.key === ".") {
    handleInput(event.key);

    // Keyboard থেকে mathematical operator press করলে
  } else if (
    event.key === "+" ||
    event.key === "-" ||
    event.key === "*" ||
    event.key === "/"
  ) {
    // Keyboard symbol-কে calculator operator-এ convert করছে
    handleInput(keyboardInput[event.key] || event.key);

    // Enter অথবা = press করলে calculation করবে
  } else if (event.key === "Enter" || event.key === "=") {
    handleInput("=");

    // Escape press করলে calculator clear করবে
  } else if (event.key === "Escape") {
    handleInput("AC");

    // Backspace press করলে শেষ digit delete করবে
  } else if (event.key === "Backspace") {
    handleInput("DEL");

    // Percentage key press করলে percentage calculate করবে
  } else if (event.key === "%") {
    handleInput("%");
  } else {
    // অন্য কোনো key হলে এখানেই function বন্ধ করবে
    return;
  }

  // Browser-এর default keyboard behavior বন্ধ করবে
  event.preventDefault();
});
