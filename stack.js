const stackContainer = document.getElementById('stackContainer');
let stack = [];

function push() {
    const input = document.getElementById('stackValue');
    const value = input.value.trim();
    if (!value) return alert('Enter a value!');
    stack.push(value);

    const el = document.createElement('div');
    el.className = 'stack-element';
    el.textContent = value;
    stackContainer.appendChild(el);
    input.value = '';
}

function pop() {
    if (stack.length === 0) return alert('Stack is empty!');

    stack.pop();
    const lastElement = stackContainer.lastElementChild;

    // Animate before removing
    lastElement.style.animation = 'slideOut 0.5s ease forwards';
    setTimeout(() => {
        stackContainer.removeChild(lastElement);
    }, 500);
}
