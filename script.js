const display = document.querySelector("#display");

const buttons = document.querySelectorAll("[data-value]");

const clearButton = document.querySelector("#clear");

const equalsButton = document.querySelector("#equals");


let currentInput = "";

let firstNumber = null;

let operator = null;

let shouldResetDisplay = false;


// Number and operator buttons
buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        const value = button.dataset.value;

        if (button.classList.contains("operator")) {

            chooseOperator(value);

        } else {

            enterNumber(value);

        }

    });

});


// Clear button
clearButton.addEventListener("click", function () {

    currentInput = "";

    firstNumber = null;

    operator = null;

    shouldResetDisplay = false;

    display.value = "0";

});


// Equals button
equalsButton.addEventListener("click", function () {

    calculate();

});


// Enter numbers
function enterNumber(value) {

    if (shouldResetDisplay) {

        currentInput = "";

        shouldResetDisplay = false;

    }


    // Prevent more than one decimal point
    if (value === "." && currentInput.includes(".")) {

        return;

    }


    // Replace zero with the new number
    if (currentInput === "0" && value !== ".") {

        currentInput = "";

    }


    currentInput += value;

    display.value = currentInput;

}


// Select an operator
function chooseOperator(selectedOperator) {

    if (currentInput === "" && firstNumber === null) {

        return;

    }


    if (
        firstNumber !== null &&
        operator !== null &&
        currentInput !== ""
    ) {

        calculate();

    }


    firstNumber = Number(currentInput || display.value);

    operator = selectedOperator;

    currentInput = "";

}


// Calculate the result
function calculate() {

    if (
        firstNumber === null ||
        operator === null ||
        currentInput === ""
    ) {

        return;

    }


    const secondNumber = Number(currentInput);

    let result;


    switch (operator) {

        case "+":

            result = firstNumber + secondNumber;

            break;


        case "-":

            result = firstNumber - secondNumber;

            break;


        case "*":

            result = firstNumber * secondNumber;

            break;


        case "/":

            if (secondNumber === 0) {

                display.value = "Cannot divide by 0";

                currentInput = "";

                firstNumber = null;

                operator = null;

                shouldResetDisplay = true;

                return;

            }

            result = firstNumber / secondNumber;

            break;

    }


    // Remove unnecessary decimal digits
    result = Number(result.toFixed(10));


    display.value = result;

    currentInput = String(result);

    firstNumber = null;

    operator = null;

    shouldResetDisplay = true;

}