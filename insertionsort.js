// Insertion Sort Implementation
async function insertionSort(bars) {
    const n = bars.length;
    bars[0].classList.add("done");

    for (let i = 1; i < n; i++) {
        let key = parseInt(bars[i].innerText);
        let j = i - 1;

        bars[i].classList.add("comparing");
        await sleep(speed);

        while (j >= 0 && parseInt(bars[j].innerText) > key) {
            bars[j].classList.add("comparing");
            await swap(bars[j + 1], bars[j]);
            bars[j].classList.remove("comparing"); // Remove highlight from j after swap

            // The element we are inserting is now at j
            // But due to swap, the indices shifted in terms of values
            j = j - 1;
        }
        bars[j + 1].classList.remove("comparing");

        // Mark sorted portion
        for (let k = 0; k <= i; k++) {
            bars[k].classList.add("done");
        }
    }
}
