function calculateTip() {
  const billAmount = parseFloat(document.getElementById("bill").value);
  const tipPercent = parseFloat(document.getElementById("tip").value);

  if (isNaN(billAmount) || isNaN(tipPercent)) {
    alert("Please enter valid numbers for both fields.");
    return;
  }

  const tipAmount = (billAmount * tipPercent) / 100;
  const total = billAmount + tipAmount;

  document.getElementById("total").textContent = `$${total.toFixed(2)}`;
}
