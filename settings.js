document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  // Précharger les réglages
  const savedColor = localStorage.getItem("lobsterColor");
  const savedFontSize = localStorage.getItem("lobsterFontSize");
  const savedFontFamily = localStorage.getItem("lobsterFontFamily");

  if (savedColor) document.getElementById("mainColor").value = savedColor;
  if (savedFontSize) document.getElementById("fontSize").value = savedFontSize;
  if (savedFontFamily) document.getElementById("fontFamily").value = savedFontFamily;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const mainColor = document.getElementById("mainColor").value;
    const fontSize = document.getElementById("fontSize").value;
    const fontFamily = document.getElementById("fontFamily").value;

    document.body.style.fontSize = fontSize;
    document.body.style.fontFamily = fontFamily;
    document.querySelector("header").style.backgroundColor = mainColor;
    document.querySelector("h2").style.color = mainColor;

    localStorage.setItem("lobsterColor", mainColor);
    localStorage.setItem("lobsterFontSize", fontSize);
    localStorage.setItem("lobsterFontFamily", fontFamily);

    const button = form.querySelector("button");
    button.textContent = "✅ Réglages enregistrés";
    button.style.backgroundColor = mainColor;
	document.getElementById("logoutBtn").addEventListener("click", function (e) {
  e.preventDefault();
  window.location.href = "index.html";
});
  });
});
