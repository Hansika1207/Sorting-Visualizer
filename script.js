const container = document.getElementById("array-container");
let array = [];

function resetArray() {
    container.innerHTML = "";
    array = [];
    for (let i = 0; i < 30; i++) {
        const value = Math.floor(Math.random() * 300) + 5;
        array.push(value);
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value}px`;
        container.appendChild(bar);
    }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function bubbleSort() {
    const bars = document.getElementsByClassName("bar");
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            // Visualize comparison
            bars[j].style.backgroundColor = "#e74c3c"; // Red
            bars[j + 1].style.backgroundColor = "#e74c3c";

            if (array[j] > array[j + 1]) {
                await sleep(50);
                // Swap logic
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                bars[j].style.height = `${array[j]}px`;
                bars[j + 1].style.height = `${array[j + 1]}px`;
            }

            bars[j].style.backgroundColor = "#3498db"; // Reset to Blue
            bars[j + 1].style.backgroundColor = "#3498db";
        }
        // Mark as sorted
        bars[array.length - i - 1].style.backgroundColor = "#2ecc71"; // Green
    }
}

// Initialize on load
resetArray();