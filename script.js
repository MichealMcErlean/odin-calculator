let firstOperand = 0;
let operator = '';
let secondOperand = 0;

let flagShowingResult = false;

const screen = document.querySelector(".screen");

const buttonCE = document.querySelector(".buttonCE");
const buttonBS = document.querySelector(".buttonBS");
const buttonOne = document.querySelector(".buttonOne");
const buttonTwo = document.querySelector(".buttonTwo");
const buttonThree = document.querySelector(".buttonThree");
const buttonFour = document.querySelector(".buttonFour");
const buttonFive = document.querySelector(".buttonFive");
const buttonSix = document.querySelector(".buttonSix");
const buttonSeven = document.querySelector(".buttonSeven");
const buttonEight = document.querySelector(".buttonEight");
const buttonNine = document.querySelector(".buttonNine");
const buttonZero = document.querySelector(".buttonZero");
const buttonPeriod = document.querySelector(".buttonPeriod");

const buttonPlus = document.querySelector(".buttonPlus");
const buttonMinus = document.querySelector(".buttonMinus");
const buttonMultiply = document.querySelector(".buttonMultiply");
const buttonDivide = document.querySelector(".buttonDivide");
const buttonEquals = document.querySelector(".buttonEquals")

let digitButtons = [buttonZero, buttonOne, buttonTwo, buttonThree, buttonFour, buttonFive, buttonSix, buttonSeven, buttonEight, buttonNine];
let digitButtonValues = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
let keyboardCodes = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
                        '.', '=', '+', '-', '*', '/', 'Backspace', 'Delete'];
let keyboardButtons = [buttonZero, buttonOne, buttonTwo, buttonThree, buttonFour, buttonFive, buttonSix, buttonSeven, buttonEight, buttonNine, buttonPeriod, buttonEquals, buttonPlus, buttonMinus, buttonMultiply, buttonDivide, buttonBS, buttonCE];

function add(a, b) {
    return a + b
}

function subtract(a, b) {
    return a - b;
}

function divide(a, b) {
    return a / b;
}

function multiply(a, b) {
    return a * b;
}

function operate(a, operator, b) {
    switch (operator) {
        case '+':
            return add(a, b);
            break;
        case '-':
            return subtract(a, b);
            break;
        case '*':
            return multiply(a, b);
            break;
        case '/':
            return divide(a, b);
        default:
            return NaN;
    }
}

function attemptOperation() {
    if (firstOperand && operator && secondOperand) {
        // Special case for dividing by 0
        if (operator == '/' && secondOperand == '0') {
            alert("Cannot divide by zero!");
        } else {
            let firstOpNum = Number(firstOperand);
            let secondOpNum = Number(secondOperand);
            let result = operate(firstOpNum, operator, secondOpNum);
            if (String(result).length > 14) {
                screen.textContent = result.toPrecision(14);
            } else {
                screen.textContent = result;
            }
            
            flagShowingResult = true;
        }
    }

    firstOperand = 0;
    operator = '';
    secondOperand = 0;
}

function doOperatorClick(newOperator) {
    if (firstOperand && 
            operator && 
            screen.textContent != '') {
        secondOperand = screen.textContent
        attemptOperation();
        firstOperand = screen.textContent;
        operator = newOperator;
        return;
    } else if (firstOperand && 
                operator == newOperator && 
                screen.textContent == '') {
        return;
    } else if (firstOperand &&
                operator &&
                screen.textContent == '') {
        operator = newOperator;
        return;
    } else if (screen.textContent != '') {
        firstOperand = Number(screen.textContent);
        operator = newOperator;
        screen.textContent = '';
        return;
    } else {
        return;
    }
}

buttonCE.addEventListener("click", () => {
    screen.textContent = "";
    firstOperand = 0;
    operator = "";
    secondOperand = 0;
});

buttonBS.addEventListener("click", () => {
    if (screen.textContent.length > 0) {
        screen.textContent = screen.textContent.slice(operate, -1);
    }
});

digitButtons.forEach((button, index, arr) => {
    button.addEventListener("click", () => {
        if (flagShowingResult) {
            screen.textContent = '';
            flagShowingResult = false;
        }
        if (screen.textContent.length < 15) {
            screen.textContent += digitButtonValues[index];
        }
    });
});

buttonPeriod.addEventListener('click', () => {
    if (screen.textContent.includes('.')) {
        return;
    } else if (flagShowingResult) {
        return;
    } else if (screen.textContent == '') {
        return;
    } else {
        screen.textContent += '.';
    }
});

buttonPlus.addEventListener('click', function() {
    doOperatorClick('+');
});

buttonMinus.addEventListener('click', function() {
    doOperatorClick('-');
});

buttonMultiply.addEventListener('click', function() {
    doOperatorClick('*');
});

buttonDivide.addEventListener('click', function() {
    doOperatorClick('/');
});

buttonEquals.addEventListener('click', function() {
    if (firstOperand && operator && screen.textContent != '') {
        secondOperand = screen.textContent;
        attemptOperation();
    }
});

keyboardCodes.forEach( function(element, index, array) {
    document.addEventListener('keydown', function(e) {
        if (e.key == element) keyboardButtons[index].click();
    });
});

// document.addEventListener('keydown', function(e) {
//     switch (e.key) {
//         case '0':
//             buttonZero.click();
//         case
//     }
// });