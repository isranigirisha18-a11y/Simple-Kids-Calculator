const firstNumberInput = document.getElementById("firstNumber");
const secondNumberInput = document.getElementById("secondNumber");
const operatorButtons = document.querySelectorAll(".operator");
const calculateButton = document.getElementById("calculateButton");
const clearButton = document.getElementById("clearButton");
const resultElement = document.getElementById("result");

let selectedOperator = "+";

// Let the user choose an operation.
operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedOperator = button.dataset.operator;

    operatorButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle("selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    resultElement.textContent = "🌟 Ready?";
    resultElement.classList.remove("error");
  });
});

// Perform the calculation, just like the switch statement in the C program.
function calculate() {
  const num1 = Number(firstNumberInput.value);
  const num2 = Number(secondNumberInput.value);

  if (firstNumberInput.value.trim() === "" || secondNumberInput.value.trim() === "") {
    showMessage("Please enter both numbers!", true);
    return;
  }

  let answer;
  let symbol;

  switch (selectedOperator) {
    case "+":
      answer = num1 + num2;
      symbol = "+";
      break;
    case "-":
      answer = num1 - num2;
      symbol = "−";
      break;
    case "*":
      answer = num1 * num2;
      symbol = "×";
      break;
    case "/":
      if (num2 === 0) {
        showMessage("Oops! You can't divide by zero. 😊", true);
        return;
      }
      answer = num1 / num2;
      symbol = "÷";
      break;
    case "^":
      answer = Math.pow(num1, num2);
      symbol = "^";
      break;
    default:
      showMessage("That is not a math symbol I know!", true);
      return;
  }

  if (!Number.isFinite(answer)) {
    showMessage("That answer is too big to display!", true);
    return;
  }

  const formattedAnswer = Number(answer.toPrecision(10)).toLocaleString("en-US", {
    maximumFractionDigits: 8
  });

  resultElement.classList.remove("error");
  resultElement.textContent = `🎉 ${num1} ${symbol} ${num2} = ${formattedAnswer}`;
}

function showMessage(message, isError) {
  resultElement.textContent = message;
  resultElement.classList.toggle("error", isError);
}

function clearCalculator() {
  firstNumberInput.value = "";
  secondNumberInput.value = "";
  selectedOperator = "+";

  operatorButtons.forEach((button) => {
    const isSelected = button.dataset.operator === "+";
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  resultElement.textContent = "🌟 Ready?";
  resultElement.classList.remove("error");
  firstNumberInput.focus();
}

calculateButton.addEventListener("click", calculate);
clearButton.addEventListener("click", clearCalculator);

// Press Enter in either number field to calculate.
[firstNumberInput, secondNumberInput].forEach((input) => {
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") calculate();
  });
});
