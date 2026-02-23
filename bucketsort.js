
async function bucketSort() {
    const arrayContainer = document.getElementById("array");
    const bars = document.getElementsByClassName("bar");
    const n = bars.length;

    // Create bucket container
    const bucketContainer = document.createElement("div");
    bucketContainer.id = "bucket-container";
    bucketContainer.style.display = "flex";
    bucketContainer.style.justifyContent = "center";
    bucketContainer.style.gap = "20px";
    bucketContainer.style.marginTop = "50px";
    bucketContainer.style.flexWrap = "wrap";

    // Insert after array container
    arrayContainer.parentNode.insertBefore(bucketContainer, arrayContainer.nextSibling);

    // Create 10 buckets (for range 10-99 typically)
    const buckets = [];
    for (let i = 0; i < 10; i++) {
        const bucket = document.createElement("div");
        bucket.classList.add("bucket");
        bucket.innerHTML = `<div class="bucket-label">Range ${i * 10}-${i * 10 + 9}</div>`;
        bucketContainer.appendChild(bucket);
        buckets.push(bucket);
    }

    // Distribute elements into buckets
    const tempBars = Array.from(bars); // Copy to avoid live collection issues during move

    for (let i = 0; i < n; i++) {
        const bar = tempBars[i];
        const value = parseInt(bar.innerText);
        const bucketIndex = Math.floor(value / 10);

        if (bucketIndex >= 0 && bucketIndex < 10) {
            bar.style.backgroundColor = "orange";
            await sleep(speed);

            // Move visuals: append to bucket
            buckets[bucketIndex].appendChild(bar);
            bar.style.backgroundColor = "#9b59b6"; // Reset color
        }
    }

    await sleep(speed);

    // Sort individual buckets and gather back
    arrayContainer.innerHTML = ''; // Clear main container (it should be empty effectively now)

    for (let i = 0; i < 10; i++) {
        const bucket = buckets[i];
        const bucketBars = Array.from(bucket.getElementsByClassName("bar"));

        // Visualize sorting inside bucket (simple insertion sort logic for visuals)
        if (bucketBars.length > 0) {
            bucket.style.backgroundColor = "#e0e0e0";
            await sleep(speed);

            // Sort visuals by value
            bucketBars.sort((a, b) => parseInt(a.innerText) - parseInt(b.innerText));

            // Re-append sorted bars to bucket to show sorted state
            bucketBars.forEach(b => {
                b.style.backgroundColor = "lightgreen";
                bucket.appendChild(b);
            });
            await sleep(speed);
            bucket.style.backgroundColor = "transparent";

            // Move back to main array
            for (const bar of bucketBars) {
                bar.style.backgroundColor = "#1abc9c"; // Final sorted color
                arrayContainer.appendChild(bar);
                await sleep(speed / 2);
            }
        }
    }

    // Cleanup
    bucketContainer.remove();
}
