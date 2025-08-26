const poundsInput = document.getElementById("pounds");
const resultDisplay = document.getElementById("result");

poundsInput.addEventListener("input", () => {
  const pounds = parseFloat(poundsInput.value);

  if (!isNaN(pounds)) {
    const kilograms = (pounds * 0.453592).toFixed(2);
    resultDisplay.textContent = `Your weight in kg is: ${kilograms}`;

    // Clear previous timeout if it exists
    if (window.timeoutId) {
      clearTimeout(window.timeoutId);
    }

    // Set timeout to clear input and result
    window.timeoutId = setTimeout(() => {
      poundsInput.value = "";
      resultDisplay.textContent = "Your weight in kg is:";
    }, 10000); // 10 seconds
  } else {
    resultDisplay.textContent = "Your weight in kg is:";
  }
});
