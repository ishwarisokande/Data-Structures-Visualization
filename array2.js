function createArray() {
    const arrayContainer = document.getElementById("array");
    const input = document.getElementById("arrayInput").value;
    const values = input.split(",").map(num => parseInt(num.trim())).filter(num => !isNaN(num));

    // Clear previous bars
    arrayContainer.innerHTML = "";

    // Create bars
    values.forEach(value => {
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = `${value}px`;

        // Create a label for the bar
        const label = document.createElement("div");
        label.className = "bar-label";
        label.innerText = value; // Set the value of the bar

        // Append label to the bar
        bar.appendChild(label);
        // Append bar to the container
        arrayContainer.appendChild(bar);
    });
}
