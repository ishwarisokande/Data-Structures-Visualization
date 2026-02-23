const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

let nodes = [];
let edges = [];
let adjacencyList = {};

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function drawGraph() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw edges
    edges.forEach(edge => {
        ctx.beginPath();
        ctx.moveTo(nodes[edge.from].x, nodes[edge.from].y);
        ctx.lineTo(nodes[edge.to].x, nodes[edge.to].y);
        ctx.stroke();
    });

    // Draw nodes
    nodes.forEach((node, index) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 20, 0, 2 * Math.PI);
        ctx.fillStyle = node.color || "lightblue";
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "black";
        ctx.fillText(index, node.x - 5, node.y + 5);
    });
}

function addNode() {
    let x = Math.random() * 700 + 50;
    let y = Math.random() * 300 + 50;

    nodes.push({ x, y, color: "lightblue" });
    adjacencyList[nodes.length - 1] = [];
    drawGraph();
}

function addEdge() {
    let from = prompt("Enter source node index:");
    let to = prompt("Enter destination node index:");

    from = parseInt(from);
    to = parseInt(to);

    if (!isNaN(from) && !isNaN(to)) {
        edges.push({ from, to });
        adjacencyList[from].push(to);
        adjacencyList[to].push(from); // undirected
        drawGraph();
    }
}

async function startBFS() {
    let start = parseInt(prompt("Enter starting node index:"));
    if (isNaN(start)) return;

    let visited = new Array(nodes.length).fill(false);
    let queue = [];

    visited[start] = true;
    queue.push(start);

    while (queue.length > 0) {
        let node = queue.shift();

        nodes[node].color = "orange";
        drawGraph();
        await sleep(700);

        for (let neighbor of adjacencyList[node]) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                queue.push(neighbor);
            }
        }

        nodes[node].color = "green";
        drawGraph();
    }
}

async function startDFS() {
    let start = parseInt(prompt("Enter starting node index:"));
    if (isNaN(start)) return;

    let visited = new Array(nodes.length).fill(false);
    await dfsUtil(start, visited);
}

async function dfsUtil(node, visited) {
    visited[node] = true;

    nodes[node].color = "purple";
    drawGraph();
    await sleep(700);

    for (let neighbor of adjacencyList[node]) {
        if (!visited[neighbor]) {
            await dfsUtil(neighbor, visited);
        }
    }

    nodes[node].color = "green";
    drawGraph();
}
