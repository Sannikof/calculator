const inputCalc = document.querySelector('.calc__accaunt');
const resultCalc = document.querySelector('.calc__result');
const operators = ['+', '-', '*', '/'];

/**
 * 
 * @param {string} char
 * @returns {boolean}
 */

function isOperator(char) {
    return operators.includes(char);
}

/**
 * Обрабатывает ввод символа цифры оператора или точки
 * @param {string} i Вводимый символ
 */
function input(i) {
    let currentValue = inputCalc.value;

    // 1. Обработка ввода оператора + - * /
    if (isOperator(i)) {
        const lastChar = currentValue.slice(-1);

        // Если последний символ уже является оператором, заменяем его новым
        if (isOperator(lastChar)) {
            // Обрезаем последний символ и добавляем новый оператор
            inputCalc.value = currentValue.slice(0, -1) + i;
            return;
        }

        // Запрет на начало ввода выражения с оператора кроме -
        if (currentValue.length === 0 && i !== '-') {
            return;
        }
    }

    inputCalc.value = currentValue + i;
}

function result() {
    let calculationResult;
    try {
        calculationResult = eval(inputCalc.value);
    } catch (e) {
        // Обработка синтаксических ошибок
        calculationResult = undefined;
    }
    
    if (calculationResult === undefined || calculationResult === null) {
        resultCalc.value = '0,00';
        inputCalc.value = '0,00';
    } else if (calculationResult === Infinity || calculationResult === -Infinity) {
        // проверяем на Infinity
        resultCalc.value = '0,00';
        inputCalc.value = 'Dividing by zero is not allowed';
    } else {
        resultCalc.value = calculationResult;
        inputCalc.value = calculationResult;
    }
}

function reset() {
    resultCalc.value = '';
    inputCalc.value = '';
}

/**
 * Обрабатываем нажатие клавишь с клавиатуры
 * @param {KeyboardEvent}
 */

function KeyBoard(event) {
    const key = event.key;

    const isNumber = /^[0-9\.]$/;

    const allowedOperators = operators;

    if (isNumber.test(key)) {
        input(key);
        event.preventDefault(); 
        return;
    }
    //Обработка клавишь операторов
    if (allowedOperators.includes(key)) {
        input(key);
        event.preventDefault(); //Отменяет на всякий случай действие клавиш по умолчанию 
        return;
    }
    //Обработка клавиши = и Enter
    if (key === '=' || key === 'Enter') {
        result();
        event.preventDefault(); 
        return;
    }
    //обработка клавиши Escape и C
    if (key === 'Escape' || key.toLowerCase() === 'c') {
        reset();
        event.preventDefault(); 
        return;
    }
    //Обработка клавиши Backspace
    if (key === 'Backspace') {
        inputCalc.value = inputCalc.value.slice(0, -1);
        event.preventDefault(); 
        return;
    }
}
document.addEventListener('keydown', KeyBoard);