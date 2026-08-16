document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chatBox');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatForm = document.getElementById('chatForm');

    // Add a welcome message from the bot
    addBotMessage("Hello! I'm your AI assistant. How can I help you today?");

    // Function to add a user message
    function addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', 'user-message');
        messageDiv.textContent = message;
        chatBox.appendChild(messageDiv);
        scrollToBottom();
    }

    // Function to add a bot message
    function addBotMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', 'bot-message');
        messageDiv.textContent = message;
        chatBox.appendChild(messageDiv);
        scrollToBottom();
    }

    // Function to scroll to the bottom of the chat box
    function scrollToBottom() {
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    // Handle form submission
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = userInput.value.trim();
        if (message) {
            // Add user message to chat
            addUserMessage(message);
            // Clear input
            userInput.value = '';
            // Disable input and button while waiting for response
            userInput.disabled = true;
            sendBtn.disabled = true;
            sendBtn.textContent = 'Sending...';
            
            // Send message to API
            fetch('https://agent-prod.studio.lyzr.ai/v3/inference/chat/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': 'sk-default-oxJP2NVhizJeiowoZy4zGCzpjfX3TAEp'
                },
                body: JSON.stringify({
                    user_id: "amtuk119@gmail.com",
                    agent_id: "6a80a66a3cff96f7d1224f47",
                    session_id: "6a80a66a3cff96f7d1224f47-zi12lvef",
                    message: message
                })
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                // Re-enable input and button
                userInput.disabled = false;
                sendBtn.disabled = false;
                sendBtn.textContent = 'Send';
                
                // Extract bot response - adjust based on actual API response structure
                let botResponse = "I'm sorry, I couldn't process that request.";
                if (data && data.response) {
                    botResponse = data.response;
                } else if (data && data.message) {
                    botResponse = data.message;
                } else if (typeof data === 'string') {
                    botResponse = data;
                } else {
                    // Fallback: show a stringified version of the response for debugging
                    botResponse = JSON.stringify(data);
                }
                addBotMessage(botResponse);
            })
            .catch(error => {
                console.error('Error:', error);
                // Re-enable input and button
                userInput.disabled = false;
                sendBtn.disabled = false;
                sendBtn.textContent = 'Send';
                
                addBotMessage("Sorry, there was an error connecting to the AI service. Please try again.");
            });
        }
    });

    // Allow pressing Enter to send message
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            chatForm.dispatchEvent(new Event('submit'));
        }
    });
});