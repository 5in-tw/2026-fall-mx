function randomInteger(low, high) {
  return Math.floor(
    (high + 1 - low) * Math.random() + low
  );
}

// Should return a whole number between 6 and 10.
randomInteger(6, 10);

