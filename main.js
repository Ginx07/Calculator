const num1 = document.getElementById('one');
const num2 = document.getElementById('two');
const num3 = document.getElementById('three');
const num4 = document.getElementById('four');
const num5 = document.getElementById('five');
const num6 = document.getElementById('six');
const num7 = document.getElementById('seven');
const num8 = document.getElementById('eigth');
const num9 = document.getElementById('nine');
const num0 = document.getElementById('zero');
const equal = document.getElementById('equal');
const plus = document.getElementById('plus');
const subtract = document.getElementById('subtract');
const multiply = document.getElementById('multiply');
const divide = document.getElementById('divide');
let current = "";
let operator = "";
let firstNumber = "";

//add onclick
document.querySelectorAll(".number").forEach(div => {
    div.addEventListener("click", () => {
    current += div.textContent;
    display.textContent = current;
});
})
//collect value

let add = document.getElementById("+")

//use operand on value
function addition (num1, num2) {
    return num1 + num2;
    }
function subtraction (num1, num2) {
    return num1 - num2;
}
function multiply (num1, num2) {
    return num1 * num2;
}
function divide (num1, num2) {
    return num1 / num2;
}
//display total
//make the equation continous