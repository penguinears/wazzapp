<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Public Chatroom</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: #f0f2f5;
    }
    .chat-container {
      width: 400px;
      height: 600px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    header {
      padding: 12px;
      background: #128C7E;
      color: white;
      text-align: center;
    }
    .messages {
      flex: 1;
      padding: 10px;
      overflow-y: auto;
      background: #ece5dd;
    }
    .msg {
      margin: 8px 0;
      padding: 8px 12px;
      border-radius: 8px;
      max-width: 70%;
      word-wrap: break-word;
      background: #fff;
    }
    .me {
      background: #dcf8c6;
      margin-left: auto;
    }
    footer {
      display: flex;
      gap: 5px;
      padding: 10px;
      border-top: 1px solid #ddd;
      background: #f9f9f9;
    }
    input[type="text"] {
      flex: 1;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid #ccc;
    }
    button {
      padding: 8px 12px;
      border: none;
      border-radius: 8px;
      background: #128C7E;
      color: white;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="chat-container">
    <header>
      <h2>Public Chatroom</h2>
      <small id="nickname-display"></small>
    </header>

    <div class="messages" id="messages"></div>

    <footer>
      <input type="text" id="msgInput" placeholder="Type a message..." />
      <button onclick="sendMessage()">Send</button>
    </footer>
  </div>

  <script>
    let nickname = localStorage.getItem("nickname");
    if (!nickname) {
      nickname = prompt("Enter a nickname:");
      localStorage.setItem("nickname", nickname);
    }
    document.getElementById("nickname-display").innerText = "You are " + nickname;

    const messagesDiv = document.getElementById("messages");
    const input = document.getElementById("msgInput");

    // Connect to server for live updates
    const evtSource = new EventSource("/api/chat");
    evtSource.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      addMessage(msg, msg.name === nickname);
    };

    function sendMessage() {
      const text = input.value.trim();
      if (!text) return;

      fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nickname, text })
      });

      input.value = "";
    }

    function addMessage(msg, me=false) {
      const div = document.createElement("div");
      div.classList.add("msg", me ? "me" : "other");
      div.innerText = msg.name + ": " + msg.text;
      messagesDiv.appendChild(div);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
  </script>
</body>
</html>
