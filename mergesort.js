// Merge Sort Implementation

async function mergeSortHandler(bars) {
    let arr = [];
    for (let i = 0; i < bars.length; i++) {
        arr.push({
            value: parseInt(bars[i].innerText),
            index: i
        });
    }

    // We need to work with values and update DOM
    // The previous structure was complex.
    // Let's use a standard merge sort on values and update DOM at each write.

    let values = [];
    for (let i = 0; i < bars.length; i++) {
        values.push(parseInt(bars[i].innerText));
    }

    await mergeSortRecursive(values, 0, values.length - 1, bars);
}

async function mergeSortRecursive(arr, start, end, bars) {
    if (start >= end) return;

    const mid = Math.floor((start + end) / 2);

    await mergeSortRecursive(arr, start, mid, bars);
    await mergeSortRecursive(arr, mid + 1, end, bars);
    await merge(arr, start, mid, end, bars);
}

async function merge(arr, start, mid, end, bars) {
    let start2 = mid + 1;

    // If the direct merge is already sorted
    if (arr[mid] <= arr[start2]) {
        return;
    }

    // Two pointers to maintain start of both arrays to merge
    while (start <= mid && start2 <= end) {

        bars[start].classList.add("comparing");
        bars[start2].classList.add("comparing");
        await sleep(speed);

        if (arr[start] <= arr[start2]) {
            start++;
        } else {
            let value = arr[start2];
            let index = start2;

            // Shift all the elements between element 1
            // element 2, right by 1.
            while (index !== start) {
                arr[index] = arr[index - 1];
                index--;
            }
            arr[start] = value;

            // Update DOM to reflect new state after shift
            // This is efficient: we only update the range we touched
            for (let k = start; k <= start2; k++) {
                bars[k].innerText = arr[k];
                bars[k].classList.add("swapping");
            }

            await sleep(speed);

            for (let k = start; k <= start2; k++) {
                bars[k].classList.remove("swapping");
            }

            // Update all the pointers
            start++;
            mid++;
            start2++;
        }

        // Cleanup comparison highlights (safe check)
        for (let k = 0; k < bars.length; k++) {
            bars[k].classList.remove("comparing");
        }
    }
}
