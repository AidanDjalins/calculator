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
    
    //to prevent mutiple decimals "." being added
    if (input === '.' && display.value.includes('.')) {
        return;
    }

    display.value += input;
}

function clearDisplay() {
    display.value = '';
    
}

function clearAll() {
    display.value = '';
    firstNumber = "";
    operator = "";
    secondNumber = "";
    shouldClearDisplay = false;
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
    if (b === 0) {
        return "Yeah No";
    } else return a / b;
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

function formatResult(num) {
    return Number(num.toFixed(9));
}

function handleOperator(op) {
    // user just clicked an operator (no calc, just replace operator)
    if (shouldClearDisplay) {
        operator = op;
        return;
    }

    //If there is a pending calculation ('=' has not been pressed)
    if(firstNumber !== "" && operator !== "") {
        // chaining calculations 
        secondNumber = display.value;
        const result = calculate(operator, Number(firstNumber), Number(secondNumber));
        display.value = formatResult(result);
        firstNumber = result;
    } else {
        firstNumber = display.value;
    }
    operator = op;
    shouldClearDisplay = true;

}

function handleEquals() {
    if (firstNumber === '' || operator === '' || display.value === '') {
        return;
    }
    
    secondNumber = display.value;
    const result = calculate(operator, Number(firstNumber), Number(secondNumber));
    display.value = formatResult(result);

    shouldClearDisplay = true;
}

// Keyboard Support

function backspace() {
    display.value = display.value.slice(0, -1);
}

document.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'Enter':
            handleEquals();
            break;

        case 'Backspace':
            backspace();
            break;

        case 'Escape':
            clearAll();
            break;

        case '+':
        case '-':
        case '*':
        case '/':
            handleOperator(e.key);
            break;

        default:
            if (e.key >= '0' && e.key <= '9') {
                appendToDisplay(e.key);
            }
            break;
    }
});