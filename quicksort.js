// Quick Sort Implementation
async function quickSortHandler(bars) {
    await quickSort(bars, 0, bars.length - 1);
}

async function quickSort(bars, low, high) {
    if (low < high) {
        let pi = await partition(bars, low, high);

        await quickSort(bars, low, pi - 1);
        await quickSort(bars, pi + 1, high);
    }
}

async function partition(bars, low, high) {
    // Pivot is rightmost element
    let pivot = parseInt(bars[high].innerText);
    bars[high].classList.add("comparing"); // Pivot

    let i = (low - 1);

    for (let j = low; j <= high - 1; j++) {
        bars[j].classList.add("comparing");
        await sleep(speed);

        let currentVal = parseInt(bars[j].innerText);

        if (currentVal < pivot) {
            i++;
            await swap(bars[i], bars[j]);
        }
        bars[j].classList.remove("comparing");
    }

    await swap(bars[i + 1], bars[high]);

    bars[high].classList.remove("comparing");
    bars[i + 1].classList.add("done"); // Pivot is fully sorted position

    return (i + 1);
}
