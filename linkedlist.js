class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor(containerId) {
        this.head = null;
        this.container = document.getElementById(containerId);
    }

    render() {
        this.container.innerHTML = '';
        let current = this.head;

        while (current) {
            const node = document.createElement('div');
            node.className = 'linked-node';
            node.textContent = current.value;
            this.container.appendChild(node);

            if (current.next) {
                const arrow = document.createElement('div');
                arrow.className = 'pointer';
                arrow.textContent = '→';
                this.container.appendChild(arrow);
            }

            current = current.next;
        }

        const nullEnd = document.createElement('div');
        nullEnd.className = 'pointer';
        nullEnd.textContent = 'NULL';
        this.container.appendChild(nullEnd);
    }

    async insertAtStart(value) {
        const newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
        this.render();
        await this.animateLastInserted('start');
    }

    async insertAtEnd(value) {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.render();
        await this.animateLastInserted('end');
    }

    async insertAtPosition(value, pos) {
        const newNode = new Node(value);
        if (!this.head || pos <= 1) {
            await this.insertAtStart(value);
            return;
        }

        let length = 0;
        let current = this.head;
        while (current) {
            length++;
            current = current.next;
        }

        if (length === 1) {
            await this.insertAtEnd(value);
            return;
        }

        if (pos > length) pos = length;

        let prev = null;
        current = this.head;
        let index = 1;

        while (index < pos && current.next) {
            prev = current;
            current = current.next;
            index++;
        }

        newNode.next = current;
        prev.next = newNode;

        this.render();
        await this.animateMiddleInserted(pos);
    }

    delete(value) {
        if (!this.head) return;

        if (this.head.value === value) {
            this.head = this.head.next;
            this.render();
            return;
        }

        let prev = this.head;
        let current = this.head.next;

        while (current && current.value !== value) {
            prev = current;
            current = current.next;
        }

        if (current) {
            prev.next = current.next;
        }

        this.render();
    }

    async sort() {
        if (!this.head || !this.head.next) return;

        let arr = [];
        let current = this.head;
        while (current) {
            arr.push(current.value);
            current = current.next;
        }

        arr.sort((a, b) => a - b);

        this.head = null;
        for (let val of arr) {
            await this.insertAtEnd(val);
        }
    }

    async animateLastInserted(type) {
        const nodes = document.querySelectorAll('.linked-node');
        const target = (type === 'start') ? nodes[0] : nodes[nodes.length - 1];
        target.classList.add('middle-insert');
        await new Promise(resolve => setTimeout(resolve, 1000));
        target.classList.remove('middle-insert');
    }

    async animateMiddleInserted(pos) {
        const nodes = document.querySelectorAll('.linked-node');
        if (nodes[pos - 1]) {
            nodes[pos - 1].classList.add('middle-insert');
            await new Promise(resolve => setTimeout(resolve, 1000));
            nodes[pos - 1].classList.remove('middle-insert');
        }
    }
}

const linkedList = new LinkedList("linked-list");

/*doublyList*/
class DLLNode {
    constructor(value) {
        this.value = value;
        this.prev = null;
        this.next = null;
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.container = document.getElementById("doubly-linked-list");
    }

    render() {
        this.container.innerHTML = "";
        let curr = this.head;

        // Starting NULL ←
        const nullStart = document.createElement("div");
        nullStart.className = "pointer-wrapper";
        nullStart.innerHTML = `
          <div class="pointer">NULL</div>
          <div class="pointer">←</div>
        `;
        this.container.appendChild(nullStart);

        while (curr) {
            // Node
            const node = document.createElement("div");
            node.className = "doubly-node";
            node.textContent = curr.value;
            this.container.appendChild(node);

            // If next exists, show arrows
            if (curr.next) {
                const arrows = document.createElement("div");
                arrows.className = "pointer-wrapper";
                arrows.innerHTML = `
              <div class="pointer">→</div>
              <div class="pointer">←</div>
            `;
                this.container.appendChild(arrows);
            }

            curr = curr.next;
        }

        // → NULL end
        const nullEnd = document.createElement("div");
        nullEnd.className = "pointer-wrapper";
        nullEnd.innerHTML = `
          <div class="pointer">→</div>
          <div class="pointer">NULL</div>
        `;
        this.container.appendChild(nullEnd);
    }






    insertAtStart(value) {
        const newNode = new DLLNode(value);
        if (this.head) {
            newNode.next = this.head;
            this.head.prev = newNode;
        }
        this.head = newNode;
        this.render();
    }

    insertAtEnd(value) {
        const newNode = new DLLNode(value);
        if (!this.head) {
            this.head = newNode;
            return this.render();
        }
        let curr = this.head;
        while (curr.next) {
            curr = curr.next;
        }
        curr.next = newNode;
        newNode.prev = curr;
        this.render();
    }

    insertAtPosition(value, pos) {
        if (pos <= 1 || !this.head) {
            return this.insertAtStart(value);
        }

        let curr = this.head;
        let i = 1;
        while (curr && i < pos - 1) {
            curr = curr.next;
            i++;
        }

        if (!curr || !curr.next) {
            return this.insertAtEnd(value);
        }

        const newNode = new DLLNode(value);
        newNode.next = curr.next;
        newNode.prev = curr;
        curr.next.prev = newNode;
        curr.next = newNode;
        this.render();
    }

    delete(value) {
        if (!this.head) return;

        if (this.head.value === value) {
            this.head = this.head.next;
            if (this.head) this.head.prev = null;
            return this.render();
        }

        let curr = this.head;
        while (curr && curr.value !== value) {
            curr = curr.next;
        }

        if (curr) {
            if (curr.prev) curr.prev.next = curr.next;
            if (curr.next) curr.next.prev = curr.prev;
            this.render();
        }
    }
}

const doublyList = new DoublyLinkedList();

document.getElementById("dllInsertStart").addEventListener("click", () => {
    const val = parseInt(document.getElementById("dllValue").value);
    if (!isNaN(val)) doublyList.insertAtStart(val);
});

document.getElementById("dllInsertEnd").addEventListener("click", () => {
    const val = parseInt(document.getElementById("dllValue").value);
    if (!isNaN(val)) doublyList.insertAtEnd(val);
});

document.getElementById("dllInsertMiddle").addEventListener("click", () => {
    const val = parseInt(document.getElementById("dllValue").value);
    const pos = parseInt(document.getElementById("dllInsertPos").value);
    if (!isNaN(val) && !isNaN(pos)) doublyList.insertAtPosition(val, pos);
});

document.getElementById("dllDelete").addEventListener("click", () => {
    const val = parseInt(document.getElementById("dllValue").value);
    if (!isNaN(val)) doublyList.delete(val);
});
