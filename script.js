// Calculator Class - Clean and modular design
class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
    }

    // Clear all values
    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
    }

    // Delete last character
    delete() {
        if (this.currentOperand === '0') return;
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.toString().slice(0, -1);
        }
    }

    // Append number to current operand
    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
    }

    // Choose operation
    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        // Map data-action to symbols
        const operationSymbols = {
            'add': '+',
            'subtract': '−',
            'multiply': '×',
            'divide': '÷'
        };
        
        this.operation = operationSymbols[operation] || operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    // Compute the result
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '−':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    this.currentOperand = 'Hata';
                    this.previousOperand = '';
                    this.operation = undefined;
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
    }

    // Calculate percentage
    percent() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = (current / 100).toString();
    }

    // Get display number with formatting
    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    // Update display
    updateDisplay() {
        this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand);
        
        if (this.operation != null) {
            this.previousOperandTextElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }
    }
}

// DOM Elements
const numberButtons = document.querySelectorAll('.number');
const operationButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('.equals');
const deleteButton = document.querySelector('.function[data-action="delete"]');
const allClearButton = document.querySelector('.function[data-action="clear"]');
const percentButton = document.querySelector('.function[data-action="percent"]');
const previousOperandTextElement = document.getElementById('previousOperand');
const currentOperandTextElement = document.getElementById('currentOperand');
const themeToggle = document.getElementById('themeToggle');

// Initialize calculator
const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

// Number button click handler
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.getAttribute('data-value'));
        calculator.updateDisplay();
        addPressAnimation(button);
    });
});

// Operation button click handler
operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.getAttribute('data-action'));
        calculator.updateDisplay();
        addPressAnimation(button);
    });
});

// Equals button click handler
equalsButton.addEventListener('click', button => {
    calculator.compute();
    calculator.updateDisplay();
    addPressAnimation(equalsButton);
});

// Clear button click handler
allClearButton.addEventListener('click', () => {
    calculator.clear();
    calculator.updateDisplay();
    addPressAnimation(allClearButton);
});

// Delete button click handler
deleteButton.addEventListener('click', () => {
    calculator.delete();
    calculator.updateDisplay();
    addPressAnimation(deleteButton);
});

// Percent button click handler
percentButton.addEventListener('click', () => {
    calculator.percent();
    calculator.updateDisplay();
    addPressAnimation(percentButton);
});

// Add press animation
function addPressAnimation(button) {
    button.classList.add('pressed');
    setTimeout(() => {
        button.classList.remove('pressed');
    }, 150);
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if ((e.key >= 0 && e.key <= 9) || e.key === '.') {
        calculator.appendNumber(e.key);
        calculator.updateDisplay();
    }
    
    switch (e.key) {
        case '+':
            calculator.chooseOperation('+');
            calculator.updateDisplay();
            break;
        case '-':
            calculator.chooseOperation('−');
            calculator.updateDisplay();
            break;
        case '*':
            calculator.chooseOperation('×');
            calculator.updateDisplay();
            break;
        case '/':
            e.preventDefault();
            calculator.chooseOperation('÷');
            calculator.updateDisplay();
            break;
        case 'Enter':
        case '=':
            calculator.compute();
            calculator.updateDisplay();
            break;
        case 'Backspace':
            calculator.delete();
            calculator.updateDisplay();
            break;
        case 'Escape':
            calculator.clear();
            calculator.updateDisplay();
            break;
        case '%':
            calculator.percent();
            calculator.updateDisplay();
            break;
    }
});

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    
    if (currentTheme === 'light') {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        body.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.body.setAttribute('data-theme', 'light');
}