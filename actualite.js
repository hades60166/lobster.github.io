document.getElementById("sendBtn").addEventListener("click", function () {
  const input = document.getElementById("messageInput");
  const message = input.value.trim();

  if (message) {
    const chat = document.getElementById("chat");

    const newMessage = document.createElement("div");
    newMessage.classList.add("message", "sent");
    newMessage.textContent = message;

    chat.appendChild(newMessage);
    input.value = "";
    chat.scrollTop = chat.scrollHeight;
	document.getElementById("logoutBtn").addEventListener("click", function (e) {
  e.preventDefault();
  window.location.href = "index.html";
});
  }
});
