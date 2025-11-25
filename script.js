// Initialize Global variables
let firstNumber = "";
let operator = "";
let secondNumber = "";
let shouldClearDisplay = false;

// Calculator

const display = document.getElementById("display");

function appendToDisplay(input) {
    
    if (shouldClearDisplay) {
        clearDisplay();
        shouldClearDisplay = false;
    } 
    display.value += input;
}

function clearDisplay() {
    display.value = '';
}

// BASIC CALCULATION FUNCTIONS

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

// CALCULATION OPERATION

function calculate(operator, num1, num2) {
    switch (operator) {
        case "+":
            return add(num1, num2);

        case "-":
            return subtract(num1, num2);

        case "*":
            return multiply(num1, num2);

        case "/":
            return divide(num1, num2);
    
        default:
            return null;
    }

}

// OPERATOR AND EQUALS HANDLING

function handleOperator(op) {
    firstNumber = display.value;
    operator = op;
    shouldClearDisplay = true;
}

function handleEquals() {
    secondNumber = display.value;
    const result = calculate(operator, firstNumber, secondNumber);

    display.value = result;
}