function chromosomeCheck(sperm) {
  if (sperm === "XY" || sperm === "XX") {
    return sperm === "XY"
      ? "Congratulations! You're going to have a son."
      : "Congratulations! You're going to have a daughter.";
  }
}

console.log(chromosomeCheck("XY"));
console.log(chromosomeCheck("XX"));
