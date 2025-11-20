const display = document.querySelector("#currentNumber");
const clearButton = document.querySelector("[data-type='clear']");
const deleteButton = document.querySelector("[data-type='delete']");
const numberButtons = document.querySelectorAll(".btn.number");
const operatorButtons = document.querySelectorAll(".btn.operator");
const equalsButton = document.querySelector(".btn.equals");

let currentValue = "0";
let firstOperand = null;
let currentOperator = null;
let shouldResetCurrentValue = false;

function updateDisplay () {
    display.textContent = currentValue;
}

numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const digit = button.textContent;

        if (shouldResetCurrentValue) {
            currentValue = digit === "." ? "0." : digit;
            shouldResetCurrentValue = false;
            updateDisplay();
            return;
        }

        if (currentValue === "0" && digit !== ".") {
            currentValue = digit;
        } else {
            if (digit === "." && currentValue.includes(".")) return;
            currentValue += digit;
        }

        updateDisplay();
    });
});

updateDisplay();

function operate(a, b, operator) {
    switch (operator) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            if (b === 0) {
                alert("Cannot divide by zero!");
                return null;
            }
            return a / b;
        default:
            return b;
    }
}

const MAX_DISPLAY_LENGTH = 12;

function formatResult(value) {
    if (!isFinite(value)) {
        return "Error";
    }

    const rounded = Math.round(value * 1e6) / 1e6;

    let resultStr = rounded.toString();

    if (resultStr.length > MAX_DISPLAY_LENGTH) {
        resultStr = rounded.toExponential(6);
    }

    return resultStr;
}

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const operator = button.dataset.operator;

        const currentNumber = parseFloat(currentValue);

        if (firstOperand === null) {
            firstOperand = currentNumber;
        } else if (!shouldResetCurrentValue) {
            const result = operate(firstOperand, currentNumber, currentOperator)
            if (result === null) {
                currentValue = "0";
                firstOperand = null;
                currentOperator = null;
                updateDisplay();
                return;
            }
            firstOperand = result;
            currentValue = formatResult(result);
            updateDisplay();
        }
        currentOperator = operator;

        shouldResetCurrentValue = true;

        display.textContent = `${currentValue} ${operator}`;
    });
});

equalsButton.addEventListener("click", () => {
    if (currentOperator === null || firstOperand === null) return;

    const secondOperand = parseFloat(currentValue);
    const result = operate(firstOperand, secondOperand, currentOperator);

    if (result === null) {
        currentValue = "0";
        firstOperand = null;
        currentOperator = null;
        updateDisplay();
        return;
    }

    currentValue = formatResult(result);
    firstOperand = null;
    currentOperator = null;
    shouldResetCurrentValue = true;
    updateDisplay();
});

clearButton.addEventListener("click", () => {
    currentValue = "0";
    firstOperand = null;
    currentOperator = null;
    shouldResetCurrentValue = false;
    updateDisplay();
});

deleteButton.addEventListener("click", () => {
    currentValue = currentValue.slice(0, -1);

    if (currentValue === "") {
        currentValue = "0";
    }

    updateDisplay();
});