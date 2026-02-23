// Bubble Sort Implementation
async function bubbleSort(bars) {
    const n = bars.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            // Highlight comparing
            bars[j].classList.add("comparing");
            bars[j + 1].classList.add("comparing");

            await sleep(speed);

            // Compare values (innerText)
            const val1 = parseInt(bars[j].innerText);
            const val2 = parseInt(bars[j + 1].innerText);

            if (val1 > val2) {
                await swap(bars[j], bars[j + 1]);
            }

            bars[j].classList.remove("comparing");
            bars[j + 1].classList.remove("comparing");
        }
        // Mark last element as done
        bars[n - 1 - i].classList.add("done");
    }
    bars[0].classList.add("done");
}
