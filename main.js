//changing display box
const display = document.getElementById("display");
let firstNum = 0;
let secondNum = 0;
let operator = "";

function updateDisplay(num) {
    if(display.value === "0") {
        display.value = num;
    }
    else {
        display.value += num
    }
}

function clearDisplay() {
    display.value = "0";
    firstNum = 0;
    secondNum = 0;
    operator = "";
}

function setOperator(op) {
    //setting the first number after selecting and operator and setting screen back blank
    firstNum = parseFloat(display.value);
    operator = op;
    display.value = "";
}

function calculate() {
    secondNum = parseFloat(display.value);
    operate(firstNum,secondNum, operator);
}

//general math functions
function add (a, b) {
    return a + b;
}

function subtract (a, b) {
    return a - b;
}

function multiply (a, b) {
    return a * b;
}

function divide (a, b) {
    return a / b;
}

//applying correct operand to equation
function operate (num1, num2, operator) {
    let result
    switch (operator) {
        case "+":
            result = add(num1, num2);
            break;
        case "-":
            result = subtract(num1, num2);
            break;
        case "*":
            result = multiply(num1, num2);
            break;
        case "/":
            result = divide(num1, num2);
            break;
    }
    display.value = result
}