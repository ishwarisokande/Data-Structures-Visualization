let array = [];
let speed = 500;
let isSorting = false;

// Create random array
function createArray(size = 20) {
    if (isSorting) return;
    const arrayContainer = document.getElementById("array");
    arrayContainer.innerHTML = '';
    array = [];

    for (let i = 0; i < size; i++) {
        const value = Math.floor(Math.random() * 90) + 10;
        array.push(value);
        createBar(arrayContainer, value);
    }
}

// Create array from input
function generateFromArrayInput() {
    if (isSorting) return;
    const input = document.getElementById("arrayInput").value;
    if (!input) return alert("Please enter numbers separated by commas!");

    // Parse input
    const values = input.split(',').map(num => parseInt(num.trim())).filter(num => !isNaN(num));

    if (values.length === 0) return alert("Invalid input!");
    if (values.length > 30) return alert("Too many elements! Max 30."); // Prevent overflow

    array = values;
    const arrayContainer = document.getElementById("array");
    arrayContainer.innerHTML = '';

    array.forEach(value => {
        createBar(arrayContainer, value);
    });
}

function createBar(container, value) {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.innerText = value;
    container.appendChild(bar);
}

// Render existing array (helper)
function renderArray() {
    const arrayContainer = document.getElementById("array");
    arrayContainer.innerHTML = '';
    array.forEach(value => {
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.innerText = value;
        arrayContainer.appendChild(bar);
    });
}

// Sleep helper
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Swap helper with visual effects
async function swap(el1, el2) {
    const style1 = window.getComputedStyle(el1);
    const style2 = window.getComputedStyle(el2);

    const transform1 = style1.getPropertyValue("transform");
    const transform2 = style2.getPropertyValue("transform");

    el1.classList.add("swapping");
    el2.classList.add("swapping");

    await sleep(speed);

    // Swap values in DOM
    const temp = el1.innerText;
    el1.innerText = el2.innerText;
    el2.innerText = temp;

    el1.classList.remove("swapping");
    el2.classList.remove("swapping");
}

// Main start function
async function startSorting() {
    if (isSorting) return;
    isSorting = true;

    // Update speed from slider
    speed = document.getElementById("speed").value;

    const algo = document.getElementById("algo").value;
    const bars = document.getElementsByClassName("bar");

    // Convert DOM collection to array for easier handling if needed
    // But algorithms usually work on the 'array' data and update 'bars' DOM
    // Standardizing: Algorithms should operate on 'bars' DOM to visualize directly

    switch (algo) {
        case "bubble":
            await bubbleSort(bars);
            break;
        case "selection":
            await selectionSort(bars);
            break;
        case "insertion":
            await insertionSort(bars);
            break;
        case "merge":
            await mergeSortHandler(bars);
            break;
        case "quick":
            await quickSortHandler(bars);
            break;
        case "bucket":
            await bucketSort();
            break;
    }

    // Mark all as done
    for (let i = 0; i < bars.length; i++) {
        bars[i].classList.add("done");
    }

    isSorting = false;
}

// Event Listeners
document.getElementById("speed").addEventListener("input", (e) => {
    speed = 1050 - e.target.value; // Invert: higher value = faster (lower ms)
});

