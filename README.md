# Merge Time Ranges

This NodeJS module merges discontinuous time ranges based on a threshold in milliseconds. It ensures the output is sorted and non-overlapping.

## Usage

```js
const { mergeTimeRanges } = require('./my-module');

const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;

console.log(mergeTimeRanges(ranges, threshold));
// Output: [ [1000, 2000], [2500, 4100], [8000, 9500] ]
