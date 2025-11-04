const { mergeTimeRanges } = require('./my-module');

const testCases = [
  {
    ranges: [
      [1000, 2000],
      [2500, 4000],
      [3900, 4100],
      [8000, 9000],
      [9050, 9500]
    ],
    threshold: 200,
    expected: [
      [1000, 2000],
      [2500, 4100],
      [8000, 9500]
    ]
  },
  {
    ranges: [
      [0, 10],
      [15, 20],
      [25, 30]
    ],
    threshold: 4,
    expected: [
      [0, 10],
      [15, 20],
      [25, 30]
    ]
  },
  {
    ranges: [
      [0, 10],
      [12, 15],
      [17, 25],
      [27, 35]
    ],
    threshold: 3,
    expected: [
      [0, 35]
    ]
  }
];

testCases.forEach(({ ranges, threshold, expected }, index) => {
  const result = mergeTimeRanges(ranges, threshold);
  console.log(`Test Case ${index + 1}:`, JSON.stringify(result) === JSON.stringify(expected) ? ' Passed' : ' Failed');
});
