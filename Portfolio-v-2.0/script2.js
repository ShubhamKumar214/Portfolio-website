// Select the display input
const display = document.getElementById('display');

// Map button IDs to their values
const buttonMap = {
    seven: '7',
    eight: '8',
    nine: '9',
    four: '4',
    five: '5',
    six: '6',
    one: '1',
    two: '2',
    three: '3',
    zero: '0',
    dec: '.'
};

// Attach event listeners to number and decimal buttons
Object.entries(buttonMap).forEach(([id, value]) => {
    let btn = document.getElementById(id);
    if (!btn && value === '4') {
        // Find button with text "4" (since its id is missing)
        btn = [...document.querySelectorAll('.btn')].find(b => b.textContent.trim() === '4');
    }
    if (btn) {
        btn.addEventListener('click', () => appendToDisplay(value));
    }
});

// Functions to update the display
function appendToDisplay(val) {
    // Prevent multiple decimals in the same number
    if (val === '.') {
        const parts = display.value.split(/[\+\-\*\/]/);
        if (parts[parts.length - 1].includes('.')) return;
    }
    // Remove leading zero
    if (display.value == "0" && val !== '.') {
        display.value = val;
    } else {
        display.value += val;
    }
}

// Event Listeners for operator buttons
const operatorButtons = document.querySelectorAll('.btn-opr');
operatorButtons.forEach((btn) => {
    const btnText = btn.textContent.trim();

    if (btnText.includes('del')) {
        // Backspace operation for first button
        btn.addEventListener('click', backspace);
    } else if (btnText === 'CE') {
        btn.addEventListener('click', clearDisplay);
    } else if (btnText === '=') {
        btn.addEventListener('click', calculate);
    } else if (['/', '*', '-', '+'].includes(btnText)) {
        btn.addEventListener('click', () => appendOperator(btnText));
    }
});

function appendOperator(opr) {
    if (display.value === "") return;
    const lastChar = display.value[display.value.length - 1];
    if (['+', '-', '*', '/'].includes(lastChar)) {
        // Replace last operator with new one
        display.value = display.value.slice(0, -1) + opr;
    } else {
        display.value += opr;
    }
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let result = eval(display.value);
        if (result != null && result !== undefined) {
            display.value = result;
        }
    } catch (e) {
        display.value = "Error";
        setTimeout(clearDisplay, 1200);
    }
}

// Optional: Prevent user from typing directly
display.addEventListener('keydown', e => e.preventDefault());

// Optional: Keyboard Support
document.addEventListener('keydown', function(e) {
    if (e.key >= '0' && e.key <= '9') appendToDisplay(e.key);
    if (['+', '-', '*', '/'].includes(e.key)) appendOperator(e.key);
    if (e.key === 'Enter' || e.key === '=') calculate();
    if (e.key === 'Backspace') backspace();
    if (e.key === 'Delete' || e.key === 'Escape') clearDisplay();
    if (e.key === '.' && display.value.split(/[\+\-\*\/]/).slice(-1)[0].indexOf('.') === -1) appendToDisplay('.');
});