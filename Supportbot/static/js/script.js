document.addEventListener("DOMContentLoaded", function () {
    const chatBox = document.getElementById("chat-box");
    const userInput = document.getElementById("user-input");
    const sendBtn = document.getElementById("send-btn");

function appendMessage(sender, message) {
    const div = document.createElement("div");

    if (sender === "user") {
        // User message (no emoji now)
        div.classList.add("message", "user-message");
        div.innerHTML = `<span>${message}</span>`;
    } else {
        // Bot message (with circle avatar + text bubble)
        div.classList.add("message", "bot-message");
        div.innerHTML = `
            <div class="bot-avatar">🤖</div>
            <div class="bot-text">${message}</div>
        `;
    }

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;

    // Animation
    setTimeout(() => div.classList.add("show"), 100);
}


    function sendMessage() {
        const message = userInput.value.trim();
        if (!message) return;

        appendMessage("user", message);
        userInput.value = "";

        fetch("/get_response", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        })
        .then(res => res.json())
        .then(data => {
            appendMessage("bot", data.reply);
        })
        .catch(err => {
            appendMessage("bot", "⚠️ Error connecting to server");
            console.error(err);
        });
    }

    sendBtn.addEventListener("click", sendMessage);
    userInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            sendMessage();
        }
    });
});
