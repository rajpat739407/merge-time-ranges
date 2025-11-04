const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || typeof threshold !== 'number') {
    throw new Error('Invalid input');
  }

  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);

  const merged = [];
  for (const [start, end] of sorted) {
    if (merged.length === 0) {
      merged.push([start, end]);
    } else {
      const last = merged[merged.length - 1];
      if (start <= last[1] + threshold) {
        last[1] = Math.max(last[1], end);
      } else {
        merged.push([start, end]);
      }
    }
  }

  return merged;
};

module.exports = {
  mergeTimeRanges
};
