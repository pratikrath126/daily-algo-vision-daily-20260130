const container = document.getElementById('visualization');
const speedInput = document.getElementById('speed');
let array = [];
let isSorting = false;

// Generate a random integer within a range
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

// Create initial random array
function generateArray(size = 40) {
    if (isSorting) return;
    array = [];
    container.innerHTML = '';
    for (let i = 0; i < size; i++) {
        const value = randomInt(10, 350);
        array.push(value);
        
        const bar = document.createElement('div');
        bar.style.height = `${value}px`;
        bar.classList.add('bar', 'bg-teal-500');
        bar.id = `bar-${i}`;
        container.appendChild(bar);
    }
}

// Helper to pause execution
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Get delay based on speed slider (inverted: higher value = lower delay)
function getDelay() {
    return 1000 / (parseInt(speedInput.value) * 2);
}

// Swap helper with visual update
async function swap(i, j) {
    const bars = document.getElementsByClassName('bar');
    
    // Highlight swapping bars
    bars[i].classList.remove('bg-teal-500');
    bars[i].classList.add('bg-yellow-500');
    bars[j].classList.remove('bg-teal-500');
    bars[j].classList.add('bg-yellow-500');
    
    await sleep(getDelay());
    
    // Swap in data
    let temp = array[i];
    array[i] = array[j];
    array[j] = temp;
    
    // Swap visually
    bars[i].style.height = `${array[i]}px`;
    bars[j].style.height = `${array[j]}px`;
    
    await sleep(getDelay());
    
    // Remove highlight
    bars[i].classList.remove('bg-yellow-500');
    bars[i].classList.add('bg-teal-500');
    bars[j].classList.remove('bg-yellow-500');
    bars[j].classList.add('bg-teal-500');
}

// Bubble Sort
async function startBubbleSort() {
    if (isSorting) return;
    isSorting = true;
    const len = array.length;
    const bars = document.getElementsByClassName('bar');

    for (let i = 0; i < len; i++) {
        for (let j = 0; j < len - i - 1; j++) {
            // Highlight comparison
            bars[j].classList.add('bg-red-500');
            bars[j+1].classList.add('bg-red-500');
            
            await sleep(getDelay());
            
            if (array[j] > array[j + 1]) {
                await swap(j, j + 1);
            }
            
            bars[j].classList.remove('bg-red-500');
            bars[j+1].classList.remove('bg-red-500');
        }
        // Mark sorted element
        bars[len - i - 1].classList.remove('bg-teal-500');
        bars[len - i - 1].classList.add('bg-green-500');
    }
    // Mark remaining as sorted
    if (bars[0]) {
        bars[0].classList.remove('bg-teal-500');
        bars[0].classList.add('bg-green-500');
    }
    isSorting = false;
}

// Selection Sort
async function startSelectionSort() {
    if (isSorting) return;
    isSorting = true;
    const len = array.length;
    const bars = document.getElementsByClassName('bar');

    for (let i = 0; i < len; i++) {
        let minIdx = i;
        bars[i].classList.add('bg-blue-500'); // Current position

        for (let j = i + 1; j < len; j++) {
            bars[j].classList.add('bg-red-500'); // Scanning
            await sleep(getDelay());

            if (array[j] < array[minIdx]) {
                if (minIdx !== i) bars[minIdx].classList.remove('bg-purple-500');
                minIdx = j;
                bars[minIdx].classList.add('bg-purple-500'); // New minimum
            }
            bars[j].classList.remove('bg-red-500');
        }

        if (minIdx !== i) {
            await swap(i, minIdx);
            bars[minIdx].classList.remove('bg-purple-500');
            bars[minIdx].classList.add('bg-teal-500');
        }
        
        bars[i].classList.remove('bg-blue-500');
        bars[i].classList.remove('bg-teal-500');
        bars[i].classList.add('bg-green-500'); // Sorted
    }
    isSorting = false;
}

// Insertion Sort
async function startInsertionSort() {
    if (isSorting) return;
    isSorting = true;
    const len = array.length;
    const bars = document.getElementsByClassName('bar');
    
    // First element is trivially sorted
    bars[0].classList.remove('bg-teal-500');
    bars[0].classList.add('bg-green-500');

    for (let i = 1; i < len; i++) {
        let key = array[i];
        let j = i - 1;
        
        // Highlight key being inserted
        let height = `${key}px`;
        bars[i].style.height = height;
        bars[i].classList.add('bg-purple-500');
        
        await sleep(getDelay());

        while (j >= 0 && array[j] > key) {
            bars[j].classList.add('bg-yellow-500');
            await sleep(getDelay());
            
            array[j + 1] = array[j];
            bars[j + 1].style.height = `${array[j]}px`;
            bars[j + 1].classList.remove('bg-green-500'); // Temporarily move out of sorted
            bars[j + 1].classList.add('bg-green-500'); // Still part of sorted sub-array though
            
            bars[j].classList.remove('bg-yellow-500');
            j = j - 1;
        }
        array[j + 1] = key;
        bars[j + 1].style.height = height;
        bars[j + 1].classList.remove('bg-purple-500');
        bars[j + 1].classList.add('bg-green-500');
        
        // Ensure the whole sorted portion is green
        for(let k=0; k<=i; k++) {
             bars[k].classList.remove('bg-teal-500');
             bars[k].classList.add('bg-green-500');
        }
    }
    isSorting = false;
}

// Initialize
generateArray();