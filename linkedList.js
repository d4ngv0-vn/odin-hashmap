class Node {
    constructor(value) {
        this.value = value;
        this.nextNode = null;
    }
};

class LinkedList {
    constructor() {
        // this.headNode = null;
        // this.tailNode = null;
    }

    append(value) {
        const node = new Node(value);
        if (!this.tailNode) {
            this.tailNode = node;
            this.headNode = this.tailNode;
        } else {
            this.tailNode.nextNode = node;
            this.tailNode = this.tailNode.nextNode;
        }
    }

    preappend(value) {
        const node = new Node(value);
        if (!this.headNode) {
            this.headNode = node;
            this.tailNode = this.headNode;
        } else {
            node.nextNode = this.headNode;
            this.headNode = node;
        }
    }

    size() {
        let size = 0;
        let node = this.headNode;
        while (node) {
            ++size;
            node = node.nextNode;
        }
        return size;
    }

    head() {
        if (this.headNode) {
            return this.headNode.value;
        }
        return;
    }

    tail() {
        if (this.tailNode) {
            return this.tailNode.value;
        }
        return;
    }

    at(index) {
        let i = 0;
        let node = this.headNode;
        while (node) {
            if (i == index) {
                return node.value;
            }
            ++i;
            node = node.nextNode;
        }
        return;
    }

    pop() {
        if (this.headNode) {
            const node = this.headNode.value;
            if (this.headNode.nextNode) {
                this.headNode = this.headNode.nextNode;
            } else {
                this.headNode = null;
                this.tailNode = null;
            }
            return node;
        }
        return;
    }

    contains(value) {
        let node = this.headNode;
        while (node) {
            if (node.value == value) {
                return true;
            }
            node = node.nextNode;
        }
        return false;
    }

    findIndex(value) {
        let i = 0;
        let node = this.headNode;
        while (node) {
            if (node.value == value) {
                return i;
            }
            ++i;
            node = node.nextNode;
        }
        return -1;
    }

    insertAt(index, ...values) {
        if (index < 0 || index > this.size()) {
            throw new Error(RangeError);
        }
        let i = 0;
        let curr = this.headNode;
        let prev = null;
        while (curr) {
            if (i == index) {
                for (let value of values) {
                    if (prev) {
                        const node = new Node(value);
                        node.nextNode = curr;
                        prev.nextNode = node;
                        prev = prev.nextNode;
                    } else {
                        this.preappend(value);
                    }
                }
                return;
            }
            ++i;
            prev = curr;
            curr = curr.nextNode;
        }
        if (i == index) {
            for (let value of values) {
                this.append(value);
            }
        }
    }

    removeAt(index) {
        if (index < 0 || index >= this.size()) {
            throw new Error(RangeError);
        }
        let i = 0;
        let prev = null;
        let curr = this.headNode;
        while (curr) {
            if (i == index) {
                if (curr == this.headNode) {
                    this.pop();
                } else if (curr == this.tailNode) {
                    prev.nextNode = null;
                    this.tailNode = prev;
                } else {
                    prev.nextNode = curr.nextNode;
                }
                return;
            }
            ++i;
            prev = curr;
            curr = curr.nextNode;
        }
    }

    toString() {
        let str = '';
        let node = this.headNode;
        while (node) {
            str += `( ${node.value} )`;
            node = node.nextNode;
            if (node) {
                str += ' -> ';
            }
        }
        return str;
    }
};

export default LinkedList;