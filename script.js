// Get DOM elements
const inputNum = document.getElementById('inputNum');
const result = document.getElementById('result');
const buttons = document.querySelectorAll('td');

let currentInput = '';   // Stores the current input string
let calculated = false;  // Tracks if the last action was a calculation

const ops = ['+', '-', '✖️', '➗', '%']; // Supported operators

// Converts calculator symbols to valid JS expressions
const toExpression = str =>
    str.replace(/➗|÷/g, '/')
       .replace(/✖️|×/g, '*')
       .replace(/[−–]/g, '-')
       .replace(/%/g, '/100*');

// Updates the input display and shows a blurred result preview
function showInput(str) {
    inputNum.innerText = str.replace(/➗/g, '/').replace(/✖️/g, '*');
    showResult(true);
}

// Evaluates the current input and updates the result display
function showResult(blur) {
    try {
        const res = eval(toExpression(currentInput));
        if (!isFinite(res)) result.innerText = 'Cannot divide by zero';
        else if (isNaN(res)) result.innerText = '';
        else result.innerText = res;
        // Blur result if previewing, not after calculation
        result.classList.toggle('blur', blur && !isNaN(res) && isFinite(res));
    } catch {
        result.innerText = '';
        result.classList.remove('blur');
    }
}

// Resets calculator state and display
function reset() {
    currentInput = '';
    inputNum.innerText = '';
    result.innerText = '';
    result.classList.remove('blur');
    calculated = false;
}

// Final evaluation when '=' is pressed
function evaluate() {
    try {
        const res = eval(toExpression(currentInput));
        result.innerText = !isFinite(res) ? 'Cannot divide by zero'
                          : isNaN(res) ? 'Invalid input'
                          : res;
        result.classList.remove('blur');
        calculated = true;
    } catch {
        result.innerText = 'Invalid input';
        result.classList.remove('blur');
    }
}

// Handle button clicks
buttons.forEach(btn => btn.addEventListener('click', () => {
    const val = btn.innerText.trim();
    if (btn.id === 'AC') return reset(); // All Clear
    if (val === '🔙' || val === 'BACK') { // Backspace
        currentInput = currentInput.slice(0, -1);
        return showInput(currentInput);
    }
    if (val === '=') return evaluate(); // Equals
    if (ops.includes(val)) { // Operator input
        // Prevent consecutive operators
        if (currentInput && !ops.includes(currentInput.slice(-1))) {
            currentInput += val;
            showInput(currentInput);
        }
        return;
    }
    if (calculated) reset(); // Start new input after calculation
    currentInput += val; // Append number or dot
    showInput(currentInput);
}));

// Handle keyboard input
document.addEventListener('keydown', e => {
    if (/[0-9+\-*/().%]/.test(e.key)) { // Number or operator
        if (calculated) reset();
        currentInput += e.key === '*' ? '✖️' : e.key === '/' ? '➗' : e.key;
        showInput(currentInput);
    } else if (e.key === 'Enter' || e.key === '=') { // Equals
        evaluate();
    } else if (e.key === 'Backspace') { // Backspace
        currentInput = currentInput.slice(0, -1);
        showInput(currentInput);
    } else if (e.key === 'Escape') { // All Clear
        reset();
    }
});