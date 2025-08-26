document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username && email && password) {
    alert(`Account created!\nUsername: ${username}\nEmail: ${email}`);
    this.reset();
  } else {
    alert("Please fill in all fields.");
  }
});
