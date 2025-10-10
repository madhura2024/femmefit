// chatbot.js content here
function sendMessage() {
    const input = document.getElementById("userInput").value;
    const chatWindow = document.getElementById("chatWindow");
  
    const userMessage = `<div class='user-msg'>You: ${input}</div>`;
    chatWindow.innerHTML += userMessage;
  
    let reply = "I'm here to help!";
    if (input.includes("cramps")) {
      reply = "Try taking a warm bath and using a heating pad. Pain relievers can help too.";
    } else if (input.includes("irregular periods")) {
      reply = "Stress and hormonal changes are common causes. You should consult a doctor.";
    }
  
    const botMessage = `<div class='bot-msg'>Bot: ${reply}</div>`;
    chatWindow.innerHTML += botMessage;
  
    document.getElementById("userInput").value = "";
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }
  