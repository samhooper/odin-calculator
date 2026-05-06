let result = "";
let firstNum = "";
let secondNum = "";
let operand = "";

const numberButtons = document.querySelectorAll('[data-number]');
const operandButtons = document.querySelectorAll('[data-operator]');
const equalsBtn = document.getElementById("equals");
const decimalPointBtn = document.getElementById("point");
const clearBtn = document.getElementById("clear");
const deleteBtn = document.getElementById("delete");
const lastScreen = document.getElementById("last");
const currentScreen = document.getElementById("current");

const operatorRegex = /[+\-*/]/;

numberButtons.forEach(btn => btn.addEventListener("click", () => appendNumber(btn.textContent)));
operandButtons.forEach(btn => btn.addEventListener("click", () => setOperand(btn.textContent, btn)));
equalsBtn.addEventListener("click", () => calculate());
clearBtn.addEventListener("click", () => clearScreen());
deleteBtn.addEventListener("click", () => deleteNumber());
decimalPointBtn.addEventListener("click", () => addDecimalPoint());

const add = function (a, b) {
    return Number.parseFloat(a) + Number.parseFloat(b);
}

const subtract = function (a, b) {
    return a - b;
}

const multiply = function (a, b) {
    return a * b;
}

const divide = function (a, b) {
    if (b == 0) {
        return "Nice try kiddo....";
    }

    return a / b;
}

const operate = function (a, b, operand) {
    switch (operand) {
        case "+":
            return add(a, b);
        case "-":
            return subtract(a, b);
        case "*": return multiply(a, b);
        case "/": return divide(a, b);
    }
}

const appendNumber = function (number) {
    if (currentScreen.textContent === "0")
        resetScreen();

    if (result !== 0)
    {
        result = 0;
        resetScreen();
    }

    currentScreen.textContent += number;

    if (operand == "") {
        firstNum += number;
        updateDisplay(firstNum);
    }
    else {
        secondNum += number;
        updateDisplay(secondNum);
    }
}

const deleteNumber = function () {
    if (currentScreen.textContent === "0")
        return;

    currentScreen.textContent = currentScreen.textContent.slice(0, -1);
    if (currentScreen.textContent === "")
        currentScreen.textContent = "0";
}

const setOperand = function (op, btn) {
    if (operand != "" && secondNum != "")
    {
        let res = operate(firstNum == "" ? "0" : firstNum, secondNum, operand);
        updateDisplay(res);
        firstNum = res;
        secondNum = "";
    }    
    operand = op;
    operandButtons.forEach(btn => btn.classList.remove("selected"));
    btn.classList.add("selected");
}

const resetScreen = function () {
    currentScreen.textContent = "";
}

const addDecimalPoint = function () {
    if (currentScreen.textContent.includes("."))
        return;

    currentScreen.textContent += ".";
}

const updateDisplay = function (display) {
    currentScreen.textContent = display;
    result = display;
}

const clearScreen = function () {
    lastScreen.textContent = "";
    currentScreen.textContent = "0";
    firstNum = "";
    secondNum = "";
    operand = "";
    result = 0;
    operandButtons.forEach(btn => btn.classList.remove("selected"));
}

const hasOperator = function(input){
    return operatorRegex.test(input);
}

const calculate = function () {
    if (firstNum == "" || operand == "" || secondNum == "")
        return;

    res = operate(firstNum, secondNum, operand);
    
    updateDisplay(res);
    
    firstNum = "";
    operand = "";
    secondNum = "";
    result = Number.parseFloat(res);
    
    operandButtons.forEach(btn => btn.classList.remove("selected"));
}