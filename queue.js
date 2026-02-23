let mode = "normal";

// Normal Queue
let queue = [];

// Circular Queue
let size = 5;
let circularQueue = new Array(size).fill(null);
let front = -1;
let rear = -1;

// Deque
let deque = [];

// Priority Queue
let priorityQueue = [];

function changeMode() {
    mode = document.getElementById("modeSelect").value;
    render();
}

function enqueueAction() {
    const input = document.getElementById("queueInput");
    const value = input.value;
    if (value === "") return alert("Enter value");

    if (mode === "normal") {
        queue.push(value);
    }

    else if (mode === "circular") {
        if ((rear + 1) % size === front)
            return alert("Circular Queue Full!");

        if (front === -1) front = 0;
        rear = (rear + 1) % size;
        circularQueue[rear] = value;
    }

    else if (mode === "deque") {
        let choice = prompt("Insert at Front (F) or Rear (R)?");
        if (choice && choice.toUpperCase() === "F")
            deque.unshift(value);
        else
            deque.push(value);
    }

    else if (mode === "priority") {
        let priority = parseInt(prompt("Enter priority (lower = higher priority):"));
        if (isNaN(priority)) return alert("Invalid priority");

        priorityQueue.push({ value, priority });
        priorityQueue.sort((a, b) => a.priority - b.priority);
    }

    input.value = "";
    render();
}

function dequeueAction() {

    if (mode === "normal") {
        if (queue.length === 0) return alert("Queue Empty");
        queue.shift();
    }

    else if (mode === "circular") {
        if (front === -1)
            return alert("Circular Queue Empty");

        circularQueue[front] = null;

        if (front === rear) {
            front = rear = -1;
        } else {
            front = (front + 1) % size;
        }
    }

    else if (mode === "deque") {
        if (deque.length === 0)
            return alert("Deque Empty");

        let choice = prompt("Delete from Front (F) or Rear (R)?");
        if (choice && choice.toUpperCase() === "F")
            deque.shift();
        else
            deque.pop();
    }

    else if (mode === "priority") {
        if (priorityQueue.length === 0)
            return alert("Priority Queue Empty");
        priorityQueue.shift();
    }

    render();
}

function render() {
    const container = document.getElementById("queueContainer");
    container.innerHTML = "";

    if (mode === "normal") {
        queue.forEach((value, index) => {
            createElement(container, value,
                index === 0 ? "Front" :
                    index === queue.length - 1 ? "Rear" : "");
        });
    }

    else if (mode === "circular") {
        circularQueue.forEach((value, index) => {
            let label = "";
            if (index === front) label += "Front ";
            if (index === rear) label += "Rear";

            createElement(container,
                value === null ? "Empty" : value,
                label);
        });
    }

    else if (mode === "deque") {
        deque.forEach((value, index) => {
            createElement(container, value,
                index === 0 ? "Front" :
                    index === deque.length - 1 ? "Rear" : "");
        });
    }

    else if (mode === "priority") {
        priorityQueue.forEach((item, index) => {
            createElement(container,
                item.value + " (P:" + item.priority + ")",
                index === 0 ? "Highest Priority" : "");
        });
    }
}

function createElement(container, value, label) {
    const div = document.createElement("div");
    div.classList.add("queue-element");
    div.innerHTML = value + (label ? "<br><small>" + label + "</small>" : "");
    container.appendChild(div);
}
