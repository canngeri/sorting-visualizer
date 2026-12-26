# Sorting Visualizer

An interactive, beginner-friendly Bubble Sort visualizer built with HTML, CSS, and vanilla JavaScript. It shows how adjacent comparisons and swaps gradually sort an array.

🇹🇷 HTML, CSS ve saf JavaScript ile geliştirilen, yeni başlayanlara uygun etkileşimli bir Bubble Sort görselleştirme uygulaması. Komşu elemanların karşılaştırılması ve yer değiştirmesiyle bir dizinin adım adım nasıl sıralandığını gösterir.

## Features

- Visualize eight values as bars.
- Generate a new random array using Shuffle.
- Start, pause, and resume the algorithm.
- Adjust animation speed during sorting.
- View the number of comparisons and swaps after a run.

### Color key

- Blue: unsorted values
- Yellow: values being compared
- Pink: values being swapped
- Green: values in their final sorted positions

## Run locally

Open `index.html` in a modern web browser. No installation or dependencies are required.

## Algorithm

Bubble Sort compares adjacent values and swaps them if the left value is greater than the right. After each pass, the largest remaining value is in its final position. This implementation performs n(n-1)/2 comparisons (O(n²)) and sorts in ascending order.

## Verification

The initial array `[65, 28, 82, 41, 93, 36, 75, 51]` produces `[28, 36, 41, 51, 65, 75, 82, 93]`, with 28 comparisons and 13 swaps. A second randomized run and the speed control were also tested in the browser.

## Project structure

- `index.html` — interface and controls
- `style.css` — layout and visual state colors
- `script.js` — sorting logic and animation

Created as a learning project while studying Mathematics and Computer Science.
