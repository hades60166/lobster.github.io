document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = this.querySelector("input[type='email']").value.trim();
  const password = this.querySelector("input[type='password']").value.trim();

  if (email && password) {
    window.location.href = "actualite.html";
  } else {
    alert("Veuillez remplir tous les champs.");
  }
});
