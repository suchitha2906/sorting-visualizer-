let comparisons = 0;

let swaps = 0;

let startTime = 0;
let array = [];

let size = 40;

let speed = 50;

let isSorting = false;

/* Delay */

function sleep(ms) {

    return new Promise(resolve =>
        setTimeout(resolve, ms));

}

/* Speed Slider Setup */

window.onload = function () {

    let slider =
        document.getElementById("speedSlider");

    slider.oninput = function () {

        speed = 105 - this.value;

    };

    generateArray();

    updateTitle();

};

/* Update Title + Complexity */

function updateTitle() {

    let algo =
        document.getElementById("algo").value;

    let title =
        document.getElementById("algoTitle");

    let complexity =
        document.getElementById("complexity");

    if (algo === "bubble") {

        title.innerText = "Bubble Sort";
        complexity.innerText =
            "Time Complexity: O(n²)";

    }

    else if (algo === "insertion") {

        title.innerText = "Insertion Sort";
        complexity.innerText =
            "Time Complexity: O(n²)";

    }

    else if (algo === "selection") {

        title.innerText = "Selection Sort";
        complexity.innerText =
            "Time Complexity: O(n²)";

    }

    else if (algo === "quick") {

        title.innerText = "Quick Sort";
        complexity.innerText =
            "Time Complexity: O(n log n)";

    }

    else if (algo === "merge") {

        title.innerText = "Merge Sort";
        complexity.innerText =
            "Time Complexity: O(n log n)";

    }

}

document
    .getElementById("algo")
    .addEventListener("change",
        updateTitle);

/* Generate Random */

function generateArray() {

    if (isSorting) return;

    size = 40;

    array = [];

    for (let i = 0; i < size; i++) {

        array.push(
            Math.floor(Math.random() * 100) + 5
        );

    }

    resetArrayColors();

}
/* Custom Input */
function setCustomArray() {

    if (isSorting) return;

    let input =
        document.getElementById("arrayInput").value;

    if (!input) {

        generateArray();
        return;

    }

    array =
        input.split(",")
            .map(num => Number(num.trim()));

    size = array.length;

    resetArrayColors();

}

/* Display */

function displayArray(highlight = []) {

    let container =
        document.getElementById("array");

    container.innerHTML = "";

    for (let i = 0; i < array.length; i++) {

        let bar =
            document.createElement("div");

        bar.style.height =
            array[i] * 4 + "px";

        bar.classList.add("bar");

        if (highlight.includes(i)) {

            bar.style.background = "#facc15";

        }

        container.appendChild(bar);

    }

}

/* Swap */

async function swap(i, j) {

    displayArray([i, j]);

    await sleep(speed);

    /* Count swap */

    swaps++;

    updateStats();

    let temp = array[i];

    array[i] = array[j];

    array[j] = temp;

    displayArray([i, j]);

    await sleep(speed);

}

/* Bubble */

async function bubbleSort() {

    for (let i = 0; i < size - 1; i++) {

        for (let j = 0; j < size - i - 1; j++) {

            displayArray([j, j + 1]);

            await sleep(speed);
            comparisons++;

            updateStats();
            if (array[j] > array[j + 1]) {

                await swap(j, j + 1);

            }

        }

    }

}

/* Insertion */

async function insertionSort() {

    for (let i = 1; i < size; i++) {

        let key = array[i];

        let j = i - 1;

        while (j >= 0 &&
            array[j] > key) {

            displayArray([j, j + 1]);

            await sleep(speed);

            array[j + 1] = array[j];

            j--;

        }

        array[j + 1] = key;

        displayArray();

    }

}

/* Selection */

async function selectionSort() {

    for (let i = 0; i < size - 1; i++) {

        let min = i;

        for (let j = i + 1; j < size; j++) {

            displayArray([min, j]);

            await sleep(speed);

            if (array[j] < array[min]) {

                min = j;

            }

        }

        await swap(i, min);

    }

}

/* Quick */

async function quickSort(low, high) {

    if (low < high) {

        let p =
            await partition(low, high);

        await quickSort(low, p - 1);

        await quickSort(p + 1, high);

    }

}

async function partition(low, high) {

    let pivot = array[high];

    let i = low - 1;

    for (let j = low; j < high; j++) {

        displayArray([j, high]);

        await sleep(speed);

        if (array[j] < pivot) {

            i++;

            await swap(i, j);

        }

    }

    await swap(i + 1, high);

    return i + 1;

}

/* Merge */

async function mergeSort(start, end) {

    if (start >= end) return;

    let mid =
        Math.floor((start + end) / 2);

    await mergeSort(start, mid);

    await mergeSort(mid + 1, end);

    await merge(start, mid, end);

}

async function merge(start, mid, end) {

    let temp = [];

    let i = start;

    let j = mid + 1;

    while (i <= mid && j <= end) {

        displayArray([i, j]);

        await sleep(speed);

        if (array[i] < array[j]) {

            temp.push(array[i++]);

        } else {

            temp.push(array[j++]);

        }

    }

    while (i <= mid)
        temp.push(array[i++]);

    while (j <= end)
        temp.push(array[j++]);

    for (let k = start; k <= end; k++) {

        array[k] = temp[k - start];

        displayArray([k]);

        await sleep(speed);

    }

}

/* Sorted Animation */

async function markSorted() {

    let bars =
        document.getElementsByClassName("bar");

    for (let i = 0; i < bars.length; i++) {

        bars[i].style.background = "#22c55e";

        await sleep(5);

    }

}

/* Start */
async function startSort() {

    if (isSorting) return;

    isSorting = true;

    /* Reset stats */

    comparisons = 0;

    swaps = 0;

    updateStats();

    startTime = Date.now();

    /* Timer update loop */

    let timer =
        setInterval(updateTime, 50);

    size = array.length;

    let algo =
        document.getElementById("algo").value;

    if (algo === "bubble")

        await bubbleSort();

    else if (algo === "insertion")

        await insertionSort();

    else if (algo === "selection")

        await selectionSort();

    else if (algo === "quick")

        await quickSort(0, size - 1);

    else if (algo === "merge")

        await mergeSort(0, size - 1);

    await markSorted();

    /* Stop timer */

    clearInterval(timer);

    updateTime();

    isSorting = false;

}
setTimeout(() => {

    generateArray();

}, 800);
function resetArrayColors() {

    displayArray();

}
function updateStats() {

    document.getElementById("comparisons")
        .innerText = comparisons;

    document.getElementById("swaps")
        .innerText = swaps;

}

function updateTime() {

    let elapsed =
        (Date.now() - startTime) / 1000;

    document.getElementById("time")
        .innerText =
        elapsed.toFixed(2);

}