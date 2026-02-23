// BST Implementation
class BSTNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.x = 0;
        this.y = 0;
        this.id = Date.now() + Math.random();
    }
}

class BST {
    constructor() {
        this.root = null;
        this.nodeElements = new Map();
        this.edgeElements = [];
        this.levelDepths = new Map();
    }

    insert(value) {
        this.root = this._insert(this.root, value);
        this.updateVisualization('bst');
        this.log(`Inserted node with value ${value}`, 'bst');
    }

    _insert(node, value) {
        if (!node) {
            return new BSTNode(value);
        }

        if (value < node.value) {
            node.left = this._insert(node.left, value);
        } else if (value > node.value) {
            node.right = this._insert(node.right, value);
        } else {
            return node; // Duplicate values not allowed
        }

        return node;
    }

    delete(value) {
        const nodeToDelete = this._findNode(this.root, value);
        if (nodeToDelete) {
            this.root = this._delete(this.root, value);
            const nodeElement = document.querySelector(`.node[data-id="${nodeToDelete.id}"]`);
            if (nodeElement) {
                nodeElement.remove();
            }
            this.updateVisualization('bst');
            this.log(`Deleted node with value ${value}`, 'bst');
        } else {
            this.log(`Node with value ${value} not found`, 'bst');
        }
    }

    _delete(node, value) {
        if (!node) return null;

        if (value < node.value) {
            node.left = this._delete(node.left, value);
        } else if (value > node.value) {
            node.right = this._delete(node.right, value);
        } else {
            if (!node.left || !node.right) {
                const temp = node.left || node.right;
                node = temp || null;
            } else {
                const temp = this._minValueNode(node.right);
                node.value = temp.value;
                node.right = this._delete(node.right, temp.value);
            }
        }

        return node;
    }

    _minValueNode(node) {
        let current = node;
        while (current.left) {
            current = current.left;
        }
        return current;
    }

    _findNode(node, value) {
        if (!node) return null;
        if (value === node.value) return node;
        if (value < node.value) return this._findNode(node.left, value);
        return this._findNode(node.right, value);
    }

    search(value) {
        const found = this._search(this.root, value);
        if (found) {
            this.log(`Found node with value ${value}`, 'bst');
            this.highlightNode(found.id, 'found', 'bst');
        } else {
            this.log(`Node with value ${value} not found`, 'bst');
        }
        return found;
    }

    _search(node, value) {
        if (!node) return null;

        this.highlightNode(node.id, 'highlight', 'bst');

        if (value === node.value) {
            return node;
        } else if (value < node.value) {
            return this._search(node.left, value);
        } else {
            return this._search(node.right, value);
        }
    }

    async traverse(order, callback) {
        this.resetNodeColors('bst');
        await this._traverse(this.root, order, callback, 'bst');
    }

    async _traverse(node, order, callback, treeType) {
        if (!node) return;

        if (order === 'preorder') {
            await this.highlightNode(node.id, 'current', treeType);
            await new Promise(resolve => setTimeout(resolve, 800));
            callback(node);
            await this.highlightNode(node.id, 'visited', treeType);
        }

        await this._traverse(node.left, order, callback, treeType);

        if (order === 'inorder') {
            await this.highlightNode(node.id, 'current', treeType);
            await new Promise(resolve => setTimeout(resolve, 800));
            callback(node);
            await this.highlightNode(node.id, 'visited', treeType);
        }

        await this._traverse(node.right, order, callback, treeType);

        if (order === 'postorder') {
            await this.highlightNode(node.id, 'current', treeType);
            await new Promise(resolve => setTimeout(resolve, 800));
            callback(node);
            await this.highlightNode(node.id, 'visited', treeType);
        }
    }

    resetNodeColors(treeType) {
        const container = document.getElementById(`${treeType}TreeContainer`);
        container.querySelectorAll('.node').forEach(node => {
            node.classList.remove('current', 'visited', 'highlight', 'found', 'rotation', 'balanced');
            node.style.backgroundColor = '#3498db';
        });
    }

    async highlightNode(nodeId, state, treeType) {
        const nodeElement = document.querySelector(`#${treeType}TreeContainer .node[data-id="${nodeId}"]`);
        if (nodeElement) {
            if (state === 'current' || state === 'found') {
                document.querySelectorAll(`#${treeType}TreeContainer .node.current`).forEach(n => {
                    n.classList.remove('current');
                    n.style.backgroundColor = '#3498db';
                });
            }

            if (state === 'current') {
                nodeElement.classList.add('current');
                nodeElement.style.backgroundColor = '#e74c3c';
            } else if (state === 'visited') {
                nodeElement.classList.add('visited');
                nodeElement.style.backgroundColor = '#f39c12';
            } else if (state === 'highlight') {
                nodeElement.classList.add('highlight');
                nodeElement.style.backgroundColor = '#e67e22';
            } else if (state === 'found') {
                nodeElement.classList.add('found');
                nodeElement.style.backgroundColor = '#2ecc71';
            } else if (state === 'rotation') {
                nodeElement.classList.add('rotation');
                nodeElement.style.backgroundColor = '#f39c12';
            } else if (state === 'balanced') {
                nodeElement.classList.add('balanced');
                nodeElement.style.backgroundColor = '#2ecc71';
            }

            await new Promise(resolve => setTimeout(resolve, 300));
        }
    }

    log(message, treeType) {
        const logContainer = document.getElementById(`${treeType}OperationLog`);
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.textContent = message;
        logContainer.appendChild(logEntry);
        logContainer.scrollTop = logContainer.scrollHeight;
    }

    updateVisualization(treeType) {
        const container = document.getElementById(`${treeType}TreeContainer`);
        container.querySelectorAll('.edge').forEach(edge => edge.remove());

        if (this.root) {
            const containerWidth = container.clientWidth;
            this.levelDepths = new Map();
            this._calculatePositions(this.root, containerWidth / 2, 50, containerWidth / 3);
            this._createNodeElements(this.root, container, treeType);
            this._createEdges(this.root, container);
        }
    }

    _calculatePositions(node, x, y, offset) {
        if (!node) return;

        const depth = Math.round(y / 80);
        if (!this.levelDepths.has(depth)) {
            this.levelDepths.set(depth, 0);
        }
        const count = this.levelDepths.get(depth);
        this.levelDepths.set(depth, count + 1);

        const positionAdjustment = (count - Math.floor(this.levelDepths.size / 2)) * 20;
        node.x = x + positionAdjustment;
        node.y = y;

        const newOffset = offset * 0.6;
        if (node.left) this._calculatePositions(node.left, x - newOffset, y + 80, newOffset);
        if (node.right) this._calculatePositions(node.right, x + newOffset, y + 80, newOffset);
    }

    _createNodeElements(node, container, treeType) {
        if (!node) return;

        let nodeElement = document.querySelector(`#${treeType}TreeContainer .node[data-id="${node.id}"]`);

        if (!nodeElement) {
            nodeElement = document.createElement('div');
            nodeElement.className = 'node';
            nodeElement.dataset.id = node.id;
            nodeElement.innerHTML = `
                    <div class="node-value">${node.value}</div>
                `;
            container.appendChild(nodeElement);
        } else {
            nodeElement.innerHTML = `
                    <div class="node-value">${node.value}</div>
                `;
        }

        nodeElement.style.left = `${node.x - 25}px`;
        nodeElement.style.top = `${node.y - 25}px`;

        this._createNodeElements(node.left, container, treeType);
        this._createNodeElements(node.right, container, treeType);
    }

    _createEdges(node, container) {
        if (!node) return;

        if (node.left) {
            this._createEdge(node, node.left, container);
            this._createEdges(node.left, container);
        }
        if (node.right) {
            this._createEdge(node, node.right, container);
            this._createEdges(node.right, container);
        }
    }

    _createEdge(parent, child, container) {
        const x1 = parent.x;
        const y1 = parent.y + 25;
        const x2 = child.x;
        const y2 = child.y - 25;
        const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

        const edge = document.createElement('div');
        edge.className = 'edge';
        edge.style.width = `${length}px`;
        edge.style.left = `${x1}px`;
        edge.style.top = `${y1}px`;
        edge.style.transform = `rotate(${angle}deg)`;
        edge.style.backgroundColor = '#7f8c8d';

        container.appendChild(edge);
    }
    // ================= HEIGHT OF TREE =================
    getTreeHeight() {
        const height = this._getHeight(this.root);
        this.log(`Height of Tree: ${height}`, 'bst');
        return height;
    }

    _getHeight(node) {
        if (!node) return -1;
        return 1 + Math.max(
            this._getHeight(node.left),
            this._getHeight(node.right)
        );
    }

    // ================= DEPTH OF NODE =================
    getNodeDepth(value) {
        const depth = this._getDepth(this.root, value, 0);

        if (depth === -1) {
            this.log(`Node ${value} not found`, 'bst');
        } else {
            this.log(`Depth of node ${value}: ${depth}`, 'bst');
        }

        return depth;
    }

    _getDepth(node, value, depth) {
        if (!node) return -1;

        if (node.value === value) return depth;

        if (value < node.value)
            return this._getDepth(node.left, value, depth + 1);
        else
            return this._getDepth(node.right, value, depth + 1);
    }

    // ================= CHECK BALANCED =================
    checkBalanced() {
        const balanced = this._isBalanced(this.root);

        if (balanced) {
            this.log("Tree is Balanced ✅", 'bst');
        } else {
            this.log("Tree is NOT Balanced ❌", 'bst');
        }

        return balanced;
    }

    _isBalanced(node) {
        if (!node) return true;

        const leftHeight = this._getHeight(node.left);
        const rightHeight = this._getHeight(node.right);

        if (Math.abs(leftHeight - rightHeight) > 1)
            return false;

        return this._isBalanced(node.left) &&
            this._isBalanced(node.right);
    }

    clear(treeType) {
        this.root = null;
        document.getElementById(`${treeType}TreeContainer`).innerHTML = '';
        this.log("Tree cleared", treeType);
    }

    async levelOrder(callback) {
        if (!this.root) return;
        const queue = [this.root];
        while (queue.length > 0) {
            const node = queue.shift();
            await this.highlightNode(node.id, 'current', 'bst');
            await new Promise(resolve => setTimeout(resolve, 800));
            callback(node);
            await this.highlightNode(node.id, 'visited', 'bst');

            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }
}

// AVL Tree Implementation
class AVLNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.height = 1;
        this.x = 0;
        this.y = 0;
        this.id = Date.now() + Math.random();
    }
}

class AVLTree {
    constructor() {
        this.root = null;
        this.nodeElements = new Map();
        this.edgeElements = [];
        this.levelDepths = new Map();
    }

    getHeight(node) {
        return node ? node.height : 0;
    }

    getBalanceFactor(node) {
        return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
    }

    updateHeight(node) {
        node.height = Math.max(this.getHeight(node.left), this.getHeight(node.right)) + 1;
    }

    rightRotate(y) {
        this.log(`Performing right rotation at node ${y.value}`, 'avl');
        const x = y.left;
        const T2 = x.right;

        x.right = y;
        y.left = T2;

        this.updateHeight(y);
        this.updateHeight(x);

        return x;
    }

    leftRotate(x) {
        this.log(`Performing left rotation at node ${x.value}`, 'avl');
        const y = x.right;
        const T2 = y.left;

        y.left = x;
        x.right = T2;

        this.updateHeight(x);
        this.updateHeight(y);

        return y;
    }

    insert(value) {
        this.root = this._insert(this.root, value);
        this.updateVisualization('avl');
    }

    _insert(node, value) {
        if (!node) {
            this.log(`Inserted node with value ${value}`, 'avl');
            return new AVLNode(value);
        }

        if (value < node.value) {
            node.left = this._insert(node.left, value);
        } else if (value > node.value) {
            node.right = this._insert(node.right, value);
        } else {
            return node; // Duplicate values not allowed
        }

        this.updateHeight(node);
        const balance = this.getBalanceFactor(node);

        // Left Left Case
        if (balance > 1 && value < node.left.value) {
            this.highlightNode(node.id, 'rotation', 'avl');
            return this.rightRotate(node);
        }

        // Right Right Case
        if (balance < -1 && value > node.right.value) {
            this.highlightNode(node.id, 'rotation', 'avl');
            return this.leftRotate(node);
        }

        // Left Right Case
        if (balance > 1 && value > node.left.value) {
            this.highlightNode(node.id, 'rotation', 'avl');
            node.left = this.leftRotate(node.left);
            return this.rightRotate(node);
        }

        // Right Left Case
        if (balance < -1 && value < node.right.value) {
            this.highlightNode(node.id, 'rotation', 'avl');
            node.right = this.rightRotate(node.right);
            return this.leftRotate(node);
        }

        return node;
    }

    delete(value) {
        const nodeToDelete = this._findNode(this.root, value);
        if (nodeToDelete) {
            this.root = this._delete(this.root, value);
            const nodeElement = document.querySelector(`#avlTreeContainer .node[data-id="${nodeToDelete.id}"]`);
            if (nodeElement) {
                nodeElement.remove();
            }
            this.updateVisualization('avl');
            this.log(`Deleted node with value ${value}`, 'avl');
        } else {
            this.log(`Node with value ${value} not found`, 'avl');
        }
    }

    _delete(node, value) {
        if (!node) return null;

        if (value < node.value) {
            node.left = this._delete(node.left, value);
        } else if (value > node.value) {
            node.right = this._delete(node.right, value);
        } else {
            if (!node.left || !node.right) {
                const temp = node.left || node.right;
                node = temp || null;
            } else {
                const temp = this._minValueNode(node.right);
                node.value = temp.value;
                node.right = this._delete(node.right, temp.value);
            }
        }

        if (!node) return null;

        this.updateHeight(node);
        const balance = this.getBalanceFactor(node);

        // Left Left Case
        if (balance > 1 && this.getBalanceFactor(node.left) >= 0) {
            this.highlightNode(node.id, 'rotation', 'avl');
            return this.rightRotate(node);
        }

        // Left Right Case
        if (balance > 1 && this.getBalanceFactor(node.left) < 0) {
            this.highlightNode(node.id, 'rotation', 'avl');
            node.left = this.leftRotate(node.left);
            return this.rightRotate(node);
        }

        // Right Right Case
        if (balance < -1 && this.getBalanceFactor(node.right) <= 0) {
            this.highlightNode(node.id, 'rotation', 'avl');
            return this.leftRotate(node);
        }

        // Right Left Case
        if (balance < -1 && this.getBalanceFactor(node.right) > 0) {
            this.highlightNode(node.id, 'rotation', 'avl');
            node.right = this.rightRotate(node.right);
            return this.leftRotate(node);
        }

        return node;
    }

    _minValueNode(node) {
        let current = node;
        while (current.left) {
            current = current.left;
        }
        return current;
    }

    _findNode(node, value) {
        if (!node) return null;
        if (value === node.value) return node;
        if (value < node.value) return this._findNode(node.left, value);
        return this._findNode(node.right, value);
    }

    search(value) {
        const found = this._search(this.root, value);
        if (found) {
            this.log(`Found node with value ${value}`, 'avl');
            this.highlightNode(found.id, 'found', 'avl');
        } else {
            this.log(`Node with value ${value} not found`, 'avl');
        }
        return found;
    }

    _search(node, value) {
        if (!node) return null;

        this.highlightNode(node.id, 'highlight', 'avl');

        if (value === node.value) {
            return node;
        } else if (value < node.value) {
            return this._search(node.left, value);
        } else {
            return this._search(node.right, value);
        }
    }

    async traverse(order, callback) {
        this.resetNodeColors('avl');
        await this._traverse(this.root, order, callback, 'avl');
    }

    async _traverse(node, order, callback, treeType) {
        if (!node) return;

        if (order === 'preorder') {
            await this.highlightNode(node.id, 'current', treeType);
            await new Promise(resolve => setTimeout(resolve, 800));
            callback(node);
            await this.highlightNode(node.id, 'visited', treeType);
        }

        await this._traverse(node.left, order, callback, treeType);

        if (order === 'inorder') {
            await this.highlightNode(node.id, 'current', treeType);
            await new Promise(resolve => setTimeout(resolve, 800));
            callback(node);
            await this.highlightNode(node.id, 'visited', treeType);
        }

        await this._traverse(node.right, order, callback, treeType);

        if (order === 'postorder') {
            await this.highlightNode(node.id, 'current', treeType);
            await new Promise(resolve => setTimeout(resolve, 800));
            callback(node);
            await this.highlightNode(node.id, 'visited', treeType);
        }
    }

    resetNodeColors(treeType) {
        const container = document.getElementById(`${treeType}TreeContainer`);
        container.querySelectorAll('.node').forEach(node => {
            node.classList.remove('current', 'visited', 'highlight', 'found', 'rotation', 'balanced');
            node.style.backgroundColor = '#3498db';
        });
    }

    async highlightNode(nodeId, state, treeType) {
        const nodeElement = document.querySelector(`#${treeType}TreeContainer .node[data-id="${nodeId}"]`);
        if (nodeElement) {
            if (state === 'current' || state === 'found') {
                document.querySelectorAll(`#${treeType}TreeContainer .node.current`).forEach(n => {
                    n.classList.remove('current');
                    n.style.backgroundColor = '#3498db';
                });
            }

            if (state === 'current') {
                nodeElement.classList.add('current');
                nodeElement.style.backgroundColor = '#e74c3c';
            } else if (state === 'visited') {
                nodeElement.classList.add('visited');
                nodeElement.style.backgroundColor = '#f39c12';
            } else if (state === 'highlight') {
                nodeElement.classList.add('highlight');
                nodeElement.style.backgroundColor = '#e67e22';
            } else if (state === 'found') {
                nodeElement.classList.add('found');
                nodeElement.style.backgroundColor = '#2ecc71';
            } else if (state === 'rotation') {
                nodeElement.classList.add('rotation');
                nodeElement.style.backgroundColor = '#f39c12';
            } else if (state === 'balanced') {
                nodeElement.classList.add('balanced');
                nodeElement.style.backgroundColor = '#2ecc71';
            }

            await new Promise(resolve => setTimeout(resolve, 300));
        }
    }

    log(message, treeType) {
        const logContainer = document.getElementById(`${treeType}OperationLog`);
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.textContent = message;
        logContainer.appendChild(logEntry);
        logContainer.scrollTop = logContainer.scrollHeight;
    }

    updateVisualization(treeType) {
        const container = document.getElementById(`${treeType}TreeContainer`);
        container.querySelectorAll('.edge').forEach(edge => edge.remove());

        if (this.root) {
            const containerWidth = container.clientWidth;
            this.levelDepths = new Map();
            this._calculatePositions(this.root, containerWidth / 2, 50, containerWidth / 3);
            this._createNodeElements(this.root, container, treeType);
            this._createEdges(this.root, container);
        }
    }

    _calculatePositions(node, x, y, offset) {
        if (!node) return;

        const depth = Math.round(y / 80);
        if (!this.levelDepths.has(depth)) {
            this.levelDepths.set(depth, 0);
        }
        const count = this.levelDepths.get(depth);
        this.levelDepths.set(depth, count + 1);

        const positionAdjustment = (count - Math.floor(this.levelDepths.size / 2)) * 20;
        node.x = x + positionAdjustment;
        node.y = y;

        const newOffset = offset * 0.6;
        if (node.left) this._calculatePositions(node.left, x - newOffset, y + 80, newOffset);
        if (node.right) this._calculatePositions(node.right, x + newOffset, y + 80, newOffset);
    }

    _createNodeElements(node, container, treeType) {
        if (!node) return;

        let nodeElement = document.querySelector(`#${treeType}TreeContainer .node[data-id="${node.id}"]`);

        if (!nodeElement) {
            nodeElement = document.createElement('div');
            nodeElement.className = 'node';
            nodeElement.dataset.id = node.id;
            nodeElement.innerHTML = `
                    <div class="node-value">${node.value}</div>
                    <div class="node-height">h:${node.height}</div>
                `;
            container.appendChild(nodeElement);
        } else {
            nodeElement.innerHTML = `
                    <div class="node-value">${node.value}</div>
                    <div class="node-height">h:${node.height}</div>
                `;
        }

        nodeElement.style.left = `${node.x - 25}px`;
        nodeElement.style.top = `${node.y - 25}px`;

        this._createNodeElements(node.left, container, treeType);
        this._createNodeElements(node.right, container, treeType);
    }

    _createEdges(node, container) {
        if (!node) return;

        if (node.left) {
            this._createEdge(node, node.left, container);
            this._createEdges(node.left, container);
        }
        if (node.right) {
            this._createEdge(node, node.right, container);
            this._createEdges(node.right, container);
        }
    }

    _createEdge(parent, child, container) {
        const x1 = parent.x;
        const y1 = parent.y + 25;
        const x2 = child.x;
        const y2 = child.y - 25;
        const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

        const edge = document.createElement('div');
        edge.className = 'edge';
        edge.style.width = `${length}px`;
        edge.style.left = `${x1}px`;
        edge.style.top = `${y1}px`;
        edge.style.transform = `rotate(${angle}deg)`;
        edge.style.backgroundColor = '#7f8c8d';

        container.appendChild(edge);
    }

    // ================= HEIGHT OF TREE =================
    getTreeHeight() {
        const height = this.getHeight(this.root) - 1; // -1 because height of single node is 0 in some definitions, or 1. Let's stick to 0-indexed edges or 1-indexed nodes.
        // In BST implementation: _getHeight returns -1 for null, so single node is 0.
        // AVL implementation: height property is 1 for leaf.
        // Let's standardize: Height is max depth. 
        // Let's reuse BST logic for consistency or generic traversal.
        return this.getHeight(this.root);
    }

    // ================= CHECK BALANCED =================
    checkBalanced() {
        const balanced = this._isBalanced(this.root);
        if (balanced) {
            this.log("Tree is Balanced ✅", 'avl');
        } else {
            this.log("Tree is NOT Balanced ❌", 'avl');
        }
        return balanced;
    }

    _isBalanced(node) {
        if (!node) return true;
        const balance = this.getBalanceFactor(node);
        if (Math.abs(balance) > 1) return false;
        return this._isBalanced(node.left) && this._isBalanced(node.right);
    }

    // ================= LEVEL ORDER =================
    async levelOrder(callback) {
        if (!this.root) return;
        const queue = [this.root];
        while (queue.length > 0) {
            const node = queue.shift();
            await this.highlightNode(node.id, 'current', 'avl');
            await new Promise(resolve => setTimeout(resolve, 800));
            callback(node);
            await this.highlightNode(node.id, 'visited', 'avl');

            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }

    clear(treeType) {
        this.root = null;
        document.getElementById(`${treeType}TreeContainer`).innerHTML = '';
        this.log("Tree cleared", treeType);
    }
}

// Global variables
const bst = new BST();
const avl = new AVLTree();
let currentTreeType = 'bst'; // 'bst' or 'avl'
let searchTreeType = 'bst'; // To remember which tree we're searching in



// BST Functions
function bstInsertNode() {
    const value = parseInt(document.getElementById('bstNodeValue').value);
    if (!isNaN(value)) {
        bst.insert(value);
        document.getElementById('bstNodeValue').value = '';
    } else {
        bst.log("Please enter a valid number", 'bst');
    }
}

function bstDeleteNode() {
    const value = parseInt(document.getElementById('bstNodeValue').value);
    if (!isNaN(value)) {
        bst.delete(value);
        document.getElementById('bstNodeValue').value = '';
    } else {
        bst.log("Please enter a valid number", 'bst');
    }
}

function bstClearTree() {
    bst.clear('bst');
}

async function bstTraverseTree() {
    const traversalType = document.getElementById('bstTraversalType').value;
    let traversal = [];
    await bst.traverse(traversalType, node => traversal.push(node.value));
    bst.log(`${traversalType} traversal: ${traversal.join(' → ')}`, 'bst');
}
// ================= EXTRA BST OPERATIONS =================

function bstCalculateHeight() {
    bst.getTreeHeight();
}

function bstCheckBalanced() {
    bst.checkBalanced();
}

function bstFindDepth() {
    const value = parseInt(prompt("Enter node value to find depth:"));

    if (!isNaN(value)) {
        bst.getNodeDepth(value);
    } else {
        bst.log("Please enter a valid number", 'bst');
    }
}

// AVL Functions
function avlInsertNode() {
    const value = parseInt(document.getElementById('avlNodeValue').value);
    if (!isNaN(value)) {
        avl.insert(value);
        document.getElementById('avlNodeValue').value = '';
    } else {
        avl.log("Please enter a valid number", 'avl');
    }
}

function avlDeleteNode() {
    const value = parseInt(document.getElementById('avlNodeValue').value);
    if (!isNaN(value)) {
        avl.delete(value);
        document.getElementById('avlNodeValue').value = '';
    } else {
        avl.log("Please enter a valid number", 'avl');
    }
}

function avlClearTree() {
    avl.clear('avl');
}

async function avlTraverseTree() {
    const traversalType = document.getElementById('avlTraversalType').value;
    let traversal = [];
    await avl.traverse(traversalType, node => traversal.push(node.value));
    avl.log(`${traversalType} traversal: ${traversal.join(' → ')}`, 'avl');
}

function avlCalculateHeight() {
    const height = avl.getTreeHeight();
    avl.log(`Height of Tree: ${height}`, 'avl');
}

function avlCheckBalanced() {
    avl.checkBalanced();
}

async function avlLevelOrder() {
    let traversal = [];
    await avl.levelOrder(node => traversal.push(node.value));
    avl.log(`Level Order traversal: ${traversal.join(' → ')}`, 'avl');
}

async function bstLevelOrder() {
    let traversal = [];
    // Need to implement levelOrder in BST class too if it's missing
    // or reusing generic logic.
    // For now, let's add it to BST class as well or error.
    // Let's assume user might click it.
    if (bst.levelOrder) {
        await bst.levelOrder(node => traversal.push(node.value));
        bst.log(`Level Order traversal: ${traversal.join(' → ')}`, 'bst');
    } else {
        bst.log("Level Order not implemented for BST", 'bst');
    }
}

// Modal Functions
function openSearchModal(treeType) {
    searchTreeType = treeType;
    document.getElementById('searchModal').style.display = 'block';
}

function closeSearchModal() {
    document.getElementById('searchModal').style.display = 'none';
}

function performSearch() {
    const value = parseInt(document.getElementById('searchValue').value);
    if (!isNaN(value)) {
        if (searchTreeType === 'bst') {
            bst.search(value);
        } else {
            avl.search(value);
        }
        document.getElementById('searchValue').value = '';
        closeSearchModal();
    } else {
        if (searchTreeType === 'bst') {
            bst.log("Please enter a valid number", 'bst');
        } else {
            avl.log("Please enter a valid number", 'avl');
        }
    }
}

// Tab Switching
function switchTab(treeType) {
    currentTreeType = treeType;

    // Update tab UI
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    document.querySelector(`.tab[onclick="switchTab('${treeType}')"]`).classList.add('active');
    document.getElementById(`${treeType}-tab`).classList.add('active');
}

// Close modal when clicking outside
window.onclick = function (event) {
    if (event.target == document.getElementById('searchModal')) {
        closeSearchModal();
    }
}
