// Selection Sort Implementation
async function selectionSort(bars) {
    const n = bars.length;

    for (let i = 0; i < n; i++) {
        let minIndex = i;
        bars[minIndex].classList.add("comparing");

        for (let j = i + 1; j < n; j++) {
            bars[j].classList.add("comparing");

            await sleep(speed);

            const val1 = parseInt(bars[j].innerText);
            const val2 = parseInt(bars[minIndex].innerText);

            if (val1 < val2) {
                if (minIndex !== i) {
                    bars[minIndex].classList.remove("comparing");
                }
                minIndex = j;
                bars[minIndex].classList.add("comparing");
            } else {
                bars[j].classList.remove("comparing");
            }
        }

        if (minIndex !== i) {
            await swap(bars[i], bars[minIndex]);
        }

        bars[minIndex].classList.remove("comparing");
        bars[i].classList.add("done");
    }
}
