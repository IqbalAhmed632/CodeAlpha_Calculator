const display = document.getElementById('display');

// Append Numbers to Display
function appendNumber(num) {
    if(display.value === 'Error') clearDisplay();
    display.value += num;
}

// Append Operators
function appendOperator(operator) {
    const lastChar = display.value.slice(-1);
    // Prevent double operators
    if(['+', '-', '*', '/', '%'].includes(lastChar)) return;
    if(display.value === '') return;
    display.value += operator;
}

// Clear Entire Display
function clearDisplay() {
    display.value = '';
}

// Delete Last Character
function deleteLast() {
    if(display.value === 'Error') {
        clearDisplay();
    } else {
        display.value = display.value.toString().slice(0, -1);
    }
}

// Calculate Result
function calculateResult() {
    try {
        // Evaluate the mathematical expression safely
        // Note: eval() is used here for simplicity in this academic task. 
        // In production apps, use a math parser library.
        let result = eval(display.value);
        
        // Handle division by zero or invalid math
        if (!isFinite(result) || isNaN(result)) {
            display.value = 'Error';
        } else {
            display.value = result;
        }
    } catch (error) {
        display.value = 'Error';
    }
}

// Bonus: Keyboard Support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    // Numbers and Decimal
    if(/[0-9]/.test(key) || key === '.') {
        appendNumber(key);
    }
    // Operators
    else if(['+', '-', '*', '/', '%'].includes(key)) {
        appendOperator(key);
    }
    // Enter key for Result
    else if(key === 'Enter') {
        calculateResult();
    }
    // Backspace for Delete
    else if(key === 'Backspace') {
        deleteLast();
    }
    // Escape for Clear All
    else if(key === 'Escape') {
        clearDisplay();
    }
});