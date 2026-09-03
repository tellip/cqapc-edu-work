// Vue：
const counter = {
    count: 0,
    add() { this.count++ }
}

// React：
const counter = count => ({
    add: () => counter(count + 1)
})

// Solid：
const counter = () => {
    let count = 0;
    return {
        add: () => count++
    }
}