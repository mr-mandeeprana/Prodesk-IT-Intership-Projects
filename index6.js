const textarea = document.getElementById("textarea");
const charCount = document.getElementById("charCount");
const charRemain = document.getElementById("charRemain");
const maxChars = 50;

textarea.addEventListener("input", () => {
  const length = textarea.value.length;
  charCount.textContent = length;
  charRemain.textContent = maxChars - length;
});

