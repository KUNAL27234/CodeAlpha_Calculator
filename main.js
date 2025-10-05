const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
let currentInput = "0";

function updateDisplay() {
  display.textContent = currentInput;
}

function calculate() {
  try {
    currentInput = eval(
      currentInput
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-") 
    ).toString();
  } catch {
    currentInput = "Error";
  }
  updateDisplay();
}


buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("clear")) {
      currentInput = "0";
    } else if (button.classList.contains("del")) {
      currentInput = currentInput.slice(0, -1) || "0";
    } else if (button.classList.contains("equal")) {
      calculate();
    } else if (["+", "−", "×", "÷"].includes(value)) {
      currentInput += value;
    } else {
      if (currentInput === "0" || currentInput === "Error") {
        currentInput = value;
      } else {
        currentInput += value;
      }
    }
    updateDisplay();
  });
});


document.addEventListener("keydown", (e) => {
  if (/[0-9.]/.test(e.key)) {
    if (currentInput === "0" || currentInput === "Error") {
      currentInput = e.key;
    } else {
      currentInput += e.key;
    }
  } else if (["+", "-", "*", "/"].includes(e.key)) {
    currentInput += e.key.replace("*", "×").replace("/", "÷");
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1) || "0";
  } else if (e.key.toLowerCase() === "c") {
    currentInput = "0";
  }
  updateDisplay();
});

updateDisplay();
