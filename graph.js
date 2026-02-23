const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

let nodes = [];
let edges = [];
let nodeId = 0;
let isDragging = false;
let dragNode = null;
let addingEdge = false;
let edgeStart = null;

// Draw function
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    edges.forEach(edge => {
        ctx.strokeStyle = edge.selected ? "green" : "black";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(edge.from.x, edge.from.y);
        ctx.lineTo(edge.to.x, edge.to.y);
        ctx.stroke();

        const midX = (edge.from.x + edge.to.x) / 2;
        const midY = (edge.from.y + edge.to.y) / 2;
        ctx.fillStyle = "#e74c3c";
        ctx.fillText(edge.weight, midX + 5, midY - 5);
    });

    nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 20, 0, Math.PI * 2);
        ctx.fillStyle = node.visited ? "red" : "#3498db";
        ctx.fill();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "white";
        ctx.fillText(`N${node.id}`, node.x - 10, node.y + 4);
    });
}

// Helper functions
function getMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}
function getNodeAt(x, y) {
    return nodes.find((node) => Math.hypot(node.x - x, node.y - y) <= 20);
}

// Canvas events
canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const clickedNode = getNodeAt(x, y);

    if (addingEdge) {
        if (!edgeStart && clickedNode) {
            edgeStart = clickedNode;
        } else if (edgeStart && clickedNode && edgeStart !== clickedNode) {
            const weight = prompt("Enter edge weight:");
            if (!isNaN(weight) && weight.trim() !== "") {
                edges.push({
                    from: edgeStart,
                    to: clickedNode,
                    weight: parseInt(weight),
                    selected: false
                });
                edgeStart = null;
                addingEdge = false;
                draw();
            }
        }
    } else if (!clickedNode) {
        nodes.push({ id: nodeId++, x, y, visited: false });
        draw();
    }
});

canvas.addEventListener("mousedown", (e) => {
    const { x, y } = getMousePos(e);
    const node = getNodeAt(x, y);
    if (node) {
        isDragging = true;
        dragNode = node;
    }
});
canvas.addEventListener("mousemove", (e) => {
    if (isDragging && dragNode) {
        const { x, y } = getMousePos(e);
        dragNode.x = x;
        dragNode.y = y;
        draw();
    }
});
canvas.addEventListener("mouseup", () => {
    isDragging = false;
    dragNode = null;
});

// Animate MST
async function highlightMST(mst) {
    edges.forEach((e) => (e.selected = false));
    nodes.forEach((n) => (n.visited = false));
    let total = 0;

    for (let edge of mst) {
        edge.selected = true;
        edge.from.visited = true;
        edge.to.visited = true;
        total += edge.weight;
        draw();
        await new Promise((r) => setTimeout(r, 800));
    }

    document.getElementById("output").innerText = `Total Weight of MST: ${total}`;
}

// Prim's Algorithm
document.getElementById("run-prims").addEventListener("click", async () => {
    if (nodes.length === 0) return;

    const startId = prompt("Enter start node ID (e.g., 0, 1, 2...)");
    const startNode = nodes.find((n) => n.id == startId);
    if (!startNode) return alert("Invalid node ID");

    let visited = new Set();
    let mst = [];
    let availableEdges = [];

    visited.add(startNode);

    while (visited.size < nodes.length) {
        edges.forEach((e) => {
            if (visited.has(e.from) && !visited.has(e.to)) {
                availableEdges.push(e);
            } else if (visited.has(e.to) && !visited.has(e.from)) {
                availableEdges.push({ ...e, from: e.to, to: e.from });
            }
        });

        availableEdges.sort((a, b) => a.weight - b.weight);
        const edge = availableEdges.shift();
        if (!visited.has(edge.to)) {
            mst.push(edge);
            visited.add(edge.to);
        }
        availableEdges = [];
    }

    await highlightMST(mst);
});

// Kruskal's Algorithm
document.getElementById("run-kruskal").addEventListener("click", async () => {
    const parent = {};
    const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const union = (a, b) => (parent[find(a)] = find(b));

    nodes.forEach((n) => (parent[n.id] = n.id));
    let mst = [];

    const sortedEdges = [...edges].sort((a, b) => a.weight - b.weight);

    for (let e of sortedEdges) {
        const a = e.from.id;
        const b = e.to.id;
        if (find(a) !== find(b)) {
            union(a, b);
            mst.push(e);
        }
    }

    await highlightMST(mst);
});

// BFS Algorithm
document.getElementById("run-bfs").addEventListener("click", async () => {
    if (nodes.length === 0) return;
    const startId = prompt("Enter start node ID for BFS:");
    const startNode = nodes.find((n) => n.id == startId);
    if (!startNode) return alert("Invalid node ID");

    // Reset visuals
    nodes.forEach(n => n.visited = false);
    edges.forEach(e => e.selected = false);
    document.getElementById("output").innerText = "Running BFS...";

    let queue = [startNode];
    startNode.visited = true;
    let visitedOrder = [];

    while (queue.length > 0) {
        const node = queue.shift();
        visitedOrder.push(node.id);
        draw();
        await new Promise(r => setTimeout(r, 800)); // Visualize step

        // Get neighbors
        let neighbors = [];
        edges.forEach(e => {
            if (e.from === node && !e.to.visited) {
                neighbors.push(e.to);
                e.selected = true; // Highlight edge traversal
            } else if (e.to === node && !e.from.visited) {
                neighbors.push(e.from);
                e.selected = true;
            }
        });

        for (let neighbor of neighbors) {
            if (!neighbor.visited) {
                neighbor.visited = true;
                queue.push(neighbor);
            }
        }
    }
    document.getElementById("output").innerText = `BFS Traversal: ${visitedOrder.join(" → ")}`;
});

// DFS Algorithm
document.getElementById("run-dfs").addEventListener("click", async () => {
    if (nodes.length === 0) return;
    const startId = prompt("Enter start node ID for DFS:");
    const startNode = nodes.find((n) => n.id == startId);
    if (!startNode) return alert("Invalid node ID");

    // Reset visuals
    nodes.forEach(n => n.visited = false);
    edges.forEach(e => e.selected = false);
    document.getElementById("output").innerText = "Running DFS...";

    let visitedOrder = [];

    async function dfs(node) {
        node.visited = true;
        visitedOrder.push(node.id);
        draw();
        await new Promise(r => setTimeout(r, 800));

        // Get unvisited neighbors
        let neighbors = [];
        edges.forEach(e => {
            if (e.from === node) neighbors.push({ node: e.to, edge: e });
            else if (e.to === node) neighbors.push({ node: e.from, edge: e });
        });

        for (let pair of neighbors) {
            if (!pair.node.visited) {
                pair.edge.selected = true;
                await dfs(pair.node);
            }
        }
    }

    await dfs(startNode);
    document.getElementById("output").innerText = `DFS Traversal: ${visitedOrder.join(" → ")}`;
});

// Controls
document.getElementById("add-edge").addEventListener("click", () => {
    addingEdge = true;
    edgeStart = null;
});
document.getElementById("clear").addEventListener("click", () => {
    nodes = [];
    edges = [];
    nodeId = 0;
    edgeStart = null;
    document.getElementById("output").innerText = "";
    draw();
});

// Initial render
// Initial render
document.addEventListener("DOMContentLoaded", () => {
    draw();
});

