function findMinMax() {
  const inputString = document.getElementById("numberInput").value.trim();

  if (!inputString) {
    alert("Please enter some numbers.");
    return;
  }

  const numbers = [];
  let hasInvalidInput = false;

  inputString.split(",").forEach((numStr) => {
    const trimmedNum = numStr.trim();
    const num = Number(trimmedNum);

    if (trimmedNum === "" || isNaN(num)) {
      hasInvalidInput = true;
    } else {
      numbers.push(num);
    }
  });

  if (hasInvalidInput || numbers.length === 0) {
    alert("Please enter a valid list of numbers separated by commas.");
    return;
  }

  let maxVal = numbers[0];
  let minVal = numbers[0];

  numbers.forEach((num) => {
    if (num > maxVal) maxVal = num;
    if (num < minVal) minVal = num;
  });

  document.getElementById("arrayDisplay").textContent = numbers.join(", ");
  document.getElementById("maxDisplay").textContent = maxVal;
  document.getElementById("minDisplay").textContent = minVal;
}
