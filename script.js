const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", function(e) {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    appendMessage(message, "user");
    userInput.value = "";

    // Simulate AI response (replace with real API call)
    setTimeout(() => {
        const botResponse = getBotResponse(message);
        appendMessage(botResponse, "bot");
    }, 800);
}

function appendMessage(message, sender) {
    const div = document.createElement("div");
    div.className = sender === "bot" ? "bot-message" : "user-message";
    div.textContent = message;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function getBotResponse(msg) {
    try {
        const res = await fetch("https://krishimitra-08182025.zapier.app/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: msg })
        });

        const data = await res.json();
        return data.reply || "Sorry, I couldn’t get a response.";
    } catch (error) {
        return "Error: Cannot reach server.";
    }
}




