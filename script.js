document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chatBox');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatForm = document.getElementById('chatForm');
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const tabs = document.querySelectorAll('.tab');

    // Add a welcome message from the bot
    addBotMessage("Hello! I'm your AI assistant. How can I help you today?");

    // Sidebar toggle
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        // Animate the hamburger to X
        const bars = sidebarToggle.querySelectorAll('.bar');
        if (sidebar.classList.contains('active')) {
            bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Tab switching
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = link.getAttribute('data-tab');
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Show active tab
            tabs.forEach(tab => {
                tab.classList.remove('active');
                if (tab.id === tabId + '-tab') {
                    tab.classList.add('active');
                }
            });
        });
    });

    // Function to add a user message
    function addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', 'user-message');
        
        const messageText = document.createElement('div');
        messageText.textContent = message;
        
        const messageTime = document.createElement('div');
        messageTime.classList.add('message-time');
        messageTime.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        messageDiv.appendChild(messageText);
        messageDiv.appendChild(messageTime);
        chatBox.appendChild(messageDiv);
        scrollToBottom();
    }

    // Function to add a bot message
    function addBotMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', 'bot-message');
        
        const messageText = document.createElement('div');
        messageText.textContent = message;
        
        const messageTime = document.createElement('div');
        messageTime.classList.add('message-time');
        messageTime.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        messageDiv.appendChild(messageText);
        messageDiv.appendChild(messageTime);
        chatBox.appendChild(messageDiv);
        scrollToBottom();
    }

    // Function to show typing indicator
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('typing-indicator');
        typingDiv.innerHTML = '<span></span><span></span><span></span>';
        chatBox.appendChild(typingDiv);
        scrollToBottom();
        return typingDiv;
    }

    // Function to remove typing indicator
    function removeTypingIndicator(element) {
        if (element && element.parentNode) {
            element.parentNode.removeChild(element);
        }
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
            
            // Show typing indicator
            const typingElement = showTypingIndicator();
            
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
                // Remove typing indicator
                removeTypingIndicator(typingElement);
                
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
                // Remove typing indicator
                removeTypingIndicator(typingElement);
                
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