document.addEventListener("DOMContentLoaded", () => {
  const editBtn = document.querySelector(".edit-btn");

  editBtn.addEventListener("click", function (e) {
    e.preventDefault();
    editBtn.textContent = "🔧 Redirection...";
    editBtn.style.opacity = "0.7";
    setTimeout(() => {
      window.location.href = "settings.html";
    }, 800);
  });

  const savedColor = localStorage.getItem("lobsterColor");
  const savedFontSize = localStorage.getItem("lobsterFontSize");
  const savedFontFamily = localStorage.getItem("lobsterFontFamily");

  if (savedColor) {
    document.querySelector("header").style.backgroundColor = savedColor;
    document.querySelector("h2")?.style.color = savedColor;
    document.querySelector(".edit-btn").style.backgroundColor = savedColor;
  }

  if (savedFontSize) document.body.style.fontSize = savedFontSize;
  if (savedFontFamily) document.body.style.fontFamily = savedFontFamily;
  document.getElementById("logoutBtn").addEventListener("click", function (e) {
  e.preventDefault();
  window.location.href = "index.html";
});
});
