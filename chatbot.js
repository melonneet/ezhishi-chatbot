(function() {
    'use strict';

    // ---- SESSION ID LOGIC ----
    // Always use a persistent sessionId for context-aware chat
    let persistentSessionId = localStorage.getItem('ezhishi_session_id');
    if (!persistentSessionId) {
        persistentSessionId = 'sess-' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('ezhishi_session_id', persistentSessionId);
    }

    window.EZhishiChatbot = {
        sessionId: persistentSessionId,
        chatHistory: [],
        
        init: function(config) {
            // Determine a robust default API URL
            let defaultApiUrl = '';
            const origin = window.location.origin;
            const basePath = (window.location.pathname.split('/').slice(0, -1).join('/') || '');

            // Prefer global EZhishiConfig if available
            if (window.EZhishiConfig && typeof window.EZhishiConfig.getCurrentApiUrl === 'function') {
                defaultApiUrl = window.EZhishiConfig.getCurrentApiUrl();
            } else if (origin.startsWith('file:')) {
                // When running from a local file (e.g. opened directly), fall back to localhost server
                defaultApiUrl = 'http://localhost:3000';
            } else {
                // Default to current origin/path when served via HTTP(S)
                defaultApiUrl = origin + basePath;
            }

            this.config = Object.assign({
                apiUrl: defaultApiUrl,
                position: 'bottom-right',
                primaryColor: '#007bff',
                title: 'eZhishi Support'
            }, config);

            console.log('eZhishi Chatbot API base URL:', this.config.apiUrl);

            this.createChatWidget();
            this.attachEventListeners();
            // Optionally call startSession for backend logic, but sessionId is always set
            this.startSession();
        },

        startSession: async function() {
            try {
                let endpoint = '/apiChat/session/start';
                let body = {};
                
                // If customer info is provided, use customer session endpoint
                if (this.config.customerEmail && this.config.enableCustomerProfile) {
                    endpoint = '/apiChat/session/start-with-customer';
                    body = {
                        email: this.config.customerEmail,
                        name: this.config.customerName || '',
                        phone: this.config.customerPhone || ''
                    };
                }
                
                const response = await fetch(`${this.config.apiUrl}${endpoint}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: Object.keys(body).length > 0 ? JSON.stringify(body) : undefined
                });
                const data = await response.json();
                // Do not overwrite persistent sessionId; keep for backend logic if needed
            } catch (error) {
                console.error('Error starting session:', error);
            }
        },

        endSession: async function() {
            if (!this.sessionId) return;
            
            try {
                await fetch(`${this.config.apiUrl}/apiChat/session/end`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ sessionId: this.sessionId })
                });
            } catch (error) {
                console.error('Error ending session:', error);
            }
        },

        createChatWidget: function() {
            // Create styles
            const style = document.createElement('style');
            style.textContent = `
                .ezhishi-chat-widget {
                    position: fixed;
                    ${this.config.position === 'bottom-right' ? 'right: 20px;' : 'left: 20px;'}
                    bottom: 20px;
                    z-index: 9999;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                }
                
                .ezhishi-chat-button {
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background-color: ${this.config.primaryColor};
                    color: white;
                    border: none;
                    cursor: pointer;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: transform 0.3s ease;
                }
                
                .ezhishi-chat-button:hover {
                    transform: scale(1.1);
                }
                
                .ezhishi-chat-button svg {
                    width: 30px;
                    height: 30px;
                }
                
                .ezhishi-chat-window {
                    position: absolute;
                    ${this.config.position === 'bottom-right' ? 'right: 0;' : 'left: 0;'}
                    bottom: 80px;
                    width: 350px;
                    height: 500px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 5px 30px rgba(0,0,0,0.2);
                    display: none;
                    flex-direction: column;
                    overflow: hidden;
                }
                
                .ezhishi-chat-header {
                    background-color: ${this.config.primaryColor};
                    color: white;
                    padding: 15px 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                }
                
                .ezhishi-header-content {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }
                
                .ezhishi-header-title {
                    font-weight: 600;
                    font-size: 16px;
                    line-height: 1.2;
                }
                
                .ezhishi-header-subtitle {
                    font-size: 12px;
                    opacity: 0.9;
                    cursor: pointer;
                    text-decoration: underline;
                }
                
                .ezhishi-header-subtitle:hover {
                    opacity: 1;
                }
                
                .ezhishi-header-right {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-end;
                    gap: 2px;
                }
                
                .ezhishi-chat-close {
                    background: none;
                    border: none;
                    color: white;
                    cursor: pointer;
                    font-size: 24px;
                    line-height: 1;
                    opacity: 0.8;
                    transition: opacity 0.3s;
                    padding: 0;
                    margin: 0;
                }
                
                .ezhishi-chat-close:hover {
                    opacity: 1;
                }
                
                .ezhishi-chat-messages {
                    flex: 1;
                    overflow-y: auto;
                    padding: 20px;
                    background-color: #f8f9fa;
                }
                
                .ezhishi-message {
                    margin-bottom: 15px;
                    animation: fadeIn 0.3s ease;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                .ezhishi-message-bot {
                    background: white;
                    padding: 12px 16px;
                    border-radius: 12px;
                    border-bottom-left-radius: 4px;
                    box-shadow: 0 1px 2px rgba(0,0,0,0.1);
                    max-width: 85%;
                    white-space: normal;
                    word-wrap: break-word;
                    overflow-wrap: break-word;
                }
                
                .ezhishi-message-user {
                    background-color: ${this.config.primaryColor};
                    color: white;
                    padding: 12px 16px;
                    border-radius: 12px;
                    border-bottom-right-radius: 4px;
                    margin-left: auto;
                    max-width: 85%;
                    word-wrap: break-word;
                }
                
                .ezhishi-message-time {
                    font-size: 11px;
                    color: #999;
                    margin-top: 4px;
                    text-align: right;
                }
                
                .ezhishi-chat-input-container {
                    padding: 15px;
                    background: white;
                    border-top: 1px solid #e0e0e0;
                    display: flex;
                    gap: 10px;
                }
                
                .ezhishi-chat-input {
                    flex: 1;
                    border: 1px solid #ddd;
                    border-radius: 24px;
                    padding: 10px 16px;
                    font-size: 14px;
                    outline: none;
                    transition: border-color 0.3s;
                }
                
                .ezhishi-chat-input:focus {
                    border-color: ${this.config.primaryColor};
                }
                
                .ezhishi-chat-send {
                    background-color: ${this.config.primaryColor};
                    color: white;
                    border: none;
                    border-radius: 50%;
                    width: 40px;
                    height: 40px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: opacity 0.3s;
                }
                
                .ezhishi-chat-send:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
                
                .ezhishi-typing {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    padding: 12px 16px;
                    background: white;
                    border-radius: 12px;
                    border-bottom-left-radius: 4px;
                    box-shadow: 0 1px 2px rgba(0,0,0,0.1);
                    max-width: 60px;
                }
                
                .ezhishi-typing-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background-color: #999;
                    animation: typing 1.4s infinite;
                }
                
                .ezhishi-typing-dot:nth-child(2) {
                    animation-delay: 0.2s;
                }
                
                .ezhishi-typing-dot:nth-child(3) {
                    animation-delay: 0.4s;
                }
                
                @keyframes typing {
                    0%, 60%, 100% {
                        transform: translateY(0);
                        opacity: 0.6;
                    }
                    30% {
                        transform: translateY(-10px);
                        opacity: 1;
                    }
                }
                
                .ezhishi-message-bot-initial {
                    display: block;
                    text-align: left;
                    width: 100%;
                    margin: 0;
                    padding: 0;
                }
                
                .ezhishi-message-bot-initial + .ezhishi-message .ezhishi-message-bot {
                    font-size: 13px;
                }
                
                @media (max-width: 480px) {
                    .ezhishi-chat-window {
                        width: 100vw;
                        height: 100vh;
                        bottom: 0;
                        ${this.config.position === 'bottom-right' ? 'right: 0;' : 'left: 0;'}
                        border-radius: 0;
                    }
                }
                .ezhishi-related-questions {
                  margin: 10px 0 0 0;
                  padding: 8px 0 0 0;
                  border-top: 1px solid #e0e0e0;
                }
                .ezhishi-related-btn {
                  display: block;
                  background: #f1f8ff;
                  color: #007bff;
                  border: none;
                  border-radius: 4px;
                  margin: 4px 0;
                  padding: 6px 10px;
                  cursor: pointer;
                  text-align: left;
                  width: 100%;
                  font-size: 13px;
                  transition: background 0.2s;
                }
                .ezhishi-related-btn:hover {
                  background: #e3f2fd;
                }
                .ezhishi-suggested-questions {
                  padding: 6px 0 4px 10px;
                  background: transparent;
                  border-top: none;
                }
                .ezhishi-suggested-questions-title {
                  font-size: 12px;
                  font-weight: 600;
                  color: #007bff;
                  margin: 0 0 6px 0;
                }
                .ezhishi-suggested-question-btn {
                  display: block;
                  background: transparent;
                  color: #007bff;
                  border: none;
                  border-radius: 0;
                  margin: 4px 0;
                  padding: 6px 0;
                  cursor: pointer;
                  text-align: left;
                  width: 100%;
                  font-size: 12px;
                  transition: color 0.2s;
                  word-wrap: break-word;
                }
                .ezhishi-suggested-question-btn:hover {
                  color: #0062cc;
                  text-decoration: underline;
                }
                .ezhishi-feedback-buttons {
                  display: flex;
                  gap: 8px;
                  margin-top: 8px;
                  padding-top: 8px;
                  border-top: 1px solid #e0e0e0;
                }
                .ezhishi-feedback-btn {
                  background: #f1f8ff;
                  color: #007bff;
                  border: 1px solid #007bff;
                  border-radius: 4px;
                  padding: 4px 12px;
                  cursor: pointer;
                  font-size: 12px;
                  transition: all 0.2s;
                }
                .ezhishi-feedback-btn:hover {
                  background: #007bff;
                  color: white;
                }
                .ezhishi-feedback-btn.selected {
                  background: #007bff;
                  color: white;
                }
                .ezhishi-contact-info {
                  margin-top: 12px;
                  padding: 12px;
                  background: #fff3cd;
                  border-left: 4px solid #ffc107;
                  border-radius: 4px;
                  font-size: 13px;
                  line-height: 1.6;
                }
                .ezhishi-contact-info strong {
                  display: block;
                  margin-bottom: 6px;
                  color: #856404;
                }
                .ezhishi-contact-info a {
                  color: #007bff;
                  text-decoration: none;
                }
                .ezhishi-contact-info a:hover {
                  text-decoration: underline;
                }
            `;
            document.head.appendChild(style);

            // Create chat widget HTML
            const widget = document.createElement('div');
            widget.className = 'ezhishi-chat-widget';
            widget.innerHTML = `
                <button class="ezhishi-chat-button" id="ezhishi-chat-toggle">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                </button>
                <div class="ezhishi-chat-window" id="ezhishi-chat-window">
                    <div class="ezhishi-chat-header">
                        <div class="ezhishi-header-content">
                            <div class="ezhishi-header-title">${this.config.title}</div>
                        </div>
                        <div class="ezhishi-header-right">
                            <button class="ezhishi-chat-close" id="ezhishi-chat-close">&times;</button>
                            <div class="ezhishi-header-subtitle">View My Chats</div>
                        </div>
                    </div>
                    <div class="ezhishi-chat-messages" id="ezhishi-chat-messages">
                        <div class="ezhishi-message">
                            <div class="ezhishi-message-bot ezhishi-message-bot-initial">
                                👋 Hi! How can I help you today?
                            </div>
                            <div class="ezhishi-message-time">${new Date().toLocaleTimeString()}</div>
                        </div>
                    </div>
                    <div class="ezhishi-suggested-questions" id="ezhishi-suggested-questions">
                        <div class="ezhishi-suggested-questions-title">Common Questions:</div>
                        <div id="ezhishi-common-questions-list">
                            <!-- Common questions will be loaded here -->
                        </div>
                    </div>
                    <div class="ezhishi-chat-input-container">
                        <input type="text" class="ezhishi-chat-input" id="ezhishi-chat-input" placeholder="Type your question...">
                        <button class="ezhishi-chat-send" id="ezhishi-chat-send">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </div>
                </div>
            `;
            document.body.appendChild(widget);

            // Add initial message to chat history
            this.chatHistory.push({
                type: 'bot',
                message: '👋 Hi! How can I help you today?',
                timestamp: new Date().toISOString()
            });

            // Add personal data warning as a separate message
            this.addMessage('Please DO NOT share personal data (e.g. name, NRIC, passport no., address) in this chat. If shared, it will be treated as consented, but will not be used and will be deleted by eZhishi.', 'bot');

            // Load common questions from API
            this.loadCommonQuestions();

            // Add click functionality to suggested questions (delegated event listener)
            const suggestedContainer = document.getElementById('ezhishi-suggested-questions');
            if (suggestedContainer) {
                suggestedContainer.addEventListener('click', (e) => {
                    if (e.target.classList.contains('ezhishi-suggested-question-btn')) {
                        const question = e.target.getAttribute('data-question');
                        // Hide suggested questions after clicking
                        suggestedContainer.style.display = 'none';
                        // Send the question
                        const input = document.getElementById('ezhishi-chat-input');
                        input.value = question;
                        document.getElementById('ezhishi-chat-send').click();
                    }
                });
            }

            // Add click functionality to "View My Chats" subtitle
            const subtitle = widget.querySelector('.ezhishi-header-subtitle');
            subtitle.addEventListener('click', () => {
                let url = 'customer-profile.html';
                if (this.config.customerEmail) {
                    url += '?email=' + encodeURIComponent(this.config.customerEmail);
                }
                window.open(url, '_blank');
            });
        },

        attachEventListeners: function() {
            const toggle = document.getElementById('ezhishi-chat-toggle');
            const close = document.getElementById('ezhishi-chat-close');
            const window = document.getElementById('ezhishi-chat-window');
            const input = document.getElementById('ezhishi-chat-input');
            const send = document.getElementById('ezhishi-chat-send');
            const messages = document.getElementById('ezhishi-chat-messages');

            // Toggle chat window
            toggle.addEventListener('click', () => {
                window.style.display = window.style.display === 'flex' ? 'none' : 'flex';
                if (window.style.display === 'flex') {
                    input.focus();
                }
            });

            // Close chat window
            close.addEventListener('click', () => {
                window.style.display = 'none';
                this.endSession();
            });

            // Send message
            const sendMessage = async () => {
                const message = input.value.trim();
                if (!message) return;

                // Hide suggested questions when user sends a message
                const suggestedContainer = document.getElementById('ezhishi-suggested-questions');
                if (suggestedContainer) {
                    suggestedContainer.style.display = 'none';
                }

                // Add user message
                this.addMessage(message, 'user');
                input.value = '';
                send.disabled = true;

                // Show typing indicator
                const typingId = this.showTyping();

                try {
                    // Send to API with session ID
                    const response = await fetch(`${this.config.apiUrl}/apiChat/search`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ 
                            query: message,
                            sessionId: this.sessionId
                        })
                    });

                    const data = await response.json();
                    
                    // Remove typing indicator
                    this.hideTyping(typingId);

                    if (data.results && data.results.length > 0) {
                        // Show the best result
                        const bestMatch = data.results[0];
                        const answer = bestMatch.answer || bestMatch.faq?.answer || "The question you asked cannot be answered here. Please WhatsApp +65 90126012 or email service@ecombay.com to contact our customer service team.";
                        
                        if (answer && answer.trim()) {
                            this.addMessage(answer, 'bot', true);
                        } else {
                            this.addMessage("The question you asked cannot be answered here. Please WhatsApp +65 90126012 or email service@ecombay.com to contact our customer service team.", 'bot', true);
                        }
                        // Show related questions if available
                        if (data.relatedQuestions && data.relatedQuestions.length > 0) {
                            this.showRelatedQuestions(data.relatedQuestions);
                        }
                    } else {
                        this.addMessage("The question you asked cannot be answered here. Please WhatsApp +65 90126012 or email service@ecombay.com to contact our customer service team.", 'bot', true);
                    }
                } catch (error) {
                    this.hideTyping(typingId);
                    this.addMessage("Sorry, I'm having trouble connecting. Please try again later.", 'bot');
                }

                send.disabled = false;
            };

            send.addEventListener('click', sendMessage);
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    sendMessage();
                }
            });

            // End session when page unloads
            window.addEventListener('beforeunload', () => {
                this.endSession();
            });
        },

        addMessage: function(text, type, showFeedback = false) {
            if (!text || typeof text !== 'string') {
                text = 'Sorry, I encountered an error processing your request.';
            }
            
            const cleanText = text.trim().replace(/\n/g, '<br>');
            const messages = document.getElementById('ezhishi-chat-messages');
            
            if (!messages) return;
            
            const messageDiv = document.createElement('div');
            messageDiv.className = 'ezhishi-message';
            
            const messageContent = document.createElement('div');
            messageContent.className = `ezhishi-message-${type}`;
            messageContent.innerHTML = cleanText;
            
            const timeDiv = document.createElement('div');
            timeDiv.className = 'ezhishi-message-time';
            timeDiv.textContent = new Date().toLocaleTimeString();
            
            messageDiv.appendChild(messageContent);
            messageDiv.appendChild(timeDiv);
            
            // Add feedback buttons for bot messages if requested
            if (type === 'bot' && showFeedback) {
                const feedbackDiv = document.createElement('div');
                feedbackDiv.className = 'ezhishi-feedback-buttons';
                feedbackDiv.innerHTML = `
                    <span style="font-size: 12px; color: #666; margin-right: 8px;">这个回答有帮助吗？ / Was this helpful?</span>
                    <button class="ezhishi-feedback-btn" data-feedback="helpful">✓ 有帮助 / Yes</button>
                    <button class="ezhishi-feedback-btn" data-feedback="not-helpful">✗ 没帮助 / No</button>
                `;
                
                // Add click handlers for feedback buttons
                const helpfulBtn = feedbackDiv.querySelector('[data-feedback="helpful"]');
                const notHelpfulBtn = feedbackDiv.querySelector('[data-feedback="not-helpful"]');
                
                helpfulBtn.addEventListener('click', () => {
                    helpfulBtn.classList.add('selected');
                    notHelpfulBtn.disabled = true;
                    notHelpfulBtn.style.opacity = '0.5';
                    helpfulBtn.disabled = true;
                    setTimeout(() => {
                        feedbackDiv.style.display = 'none';
                    }, 1000);
                });
                
                notHelpfulBtn.addEventListener('click', () => {
                    notHelpfulBtn.classList.add('selected');
                    helpfulBtn.disabled = true;
                    helpfulBtn.style.opacity = '0.5';
                    notHelpfulBtn.disabled = true;
                    
                    // Show contact information
                    const contactInfo = document.createElement('div');
                    contactInfo.className = 'ezhishi-contact-info';
                    contactInfo.innerHTML = `
                        <strong>需要更多帮助？ / Need more help?</strong>
                        请通过以下方式联系我们：<br>
                        Please contact us through the following:<br>
                        📱 WhatsApp: <a href="https://wa.me/6590126012" target="_blank">+65 9012 6012</a><br>
                        📧 Email: <a href="mailto:service@ecombay.com">service@ecombay.com</a><br>
                        📞 电话 / Phone: +65 6742 7555
                    `;
                    messageDiv.appendChild(contactInfo);
                });
                
                messageDiv.appendChild(feedbackDiv);
            }
            
            messages.appendChild(messageDiv);
            
            this.chatHistory.push({
                type: type,
                message: text,
                timestamp: new Date().toISOString()
            });
            
            // Scroll behavior based on message type and conversation length
            if (type === 'bot') {
                // When bot responds, scroll to show the current Q&A pair
                const userMessages = messages.querySelectorAll('.ezhishi-message-user');
                if (userMessages.length > 0) {
                    const lastUserMessage = userMessages[userMessages.length - 1];
                    lastUserMessage.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    messages.scrollTop = messages.scrollHeight;
                }
            } else {
                // When user sends a message, scroll to bottom to show the new message
                messages.scrollTop = messages.scrollHeight;
            }
        },
        
        loadCommonQuestions: async function() {
            try {
                const response = await fetch(`${this.config.apiUrl}/apiChat/common-questions`);
                const data = await response.json();
                
                const commonQuestionsList = document.getElementById('ezhishi-common-questions-list');
                if (commonQuestionsList && data.questions) {
                    // Clear existing content
                    commonQuestionsList.innerHTML = '';
                    
                    // Add common questions (show English)
                    data.questions.forEach(faq => {
                        const btn = document.createElement('button');
                        btn.className = 'ezhishi-suggested-question-btn';
                        // Show English
                        const displayText = faq.questionEn || faq.questionZh;
                        btn.textContent = '• ' + displayText;
                        btn.setAttribute('data-question', faq.questionEn || faq.questionZh);
                        commonQuestionsList.appendChild(btn);
                    });
                }
            } catch (error) {
                console.error('Error loading common questions:', error);
                // Fallback to default questions
                const commonQuestionsList = document.getElementById('ezhishi-common-questions-list');
                if (commonQuestionsList) {
                    commonQuestionsList.innerHTML = `
                        <button class="ezhishi-suggested-question-btn" data-question="I need help to login to Ezhishi.">• I need help to login to Ezhishi.</button>
                        <button class="ezhishi-suggested-question-btn" data-question="I forgot my password. How can I reset it?">• I forgot my password. How can I reset it?</button>
                        <button class="ezhishi-suggested-question-btn" data-question="Can I talk to a customer service agent?">• Can I talk to a customer service agent?</button>
                    `;
                }
            }
        },

        showTyping: function() {
            const messages = document.getElementById('ezhishi-chat-messages');
            const typingDiv = document.createElement('div');
            typingDiv.className = 'ezhishi-message';
            typingDiv.id = 'typing-' + Date.now();
            
            typingDiv.innerHTML = `
                <div class="ezhishi-typing">
                    <div class="ezhishi-typing-dot"></div>
                    <div class="ezhishi-typing-dot"></div>
                    <div class="ezhishi-typing-dot"></div>
                </div>
            `;
            
            messages.appendChild(typingDiv);
            // Keep scroll at bottom when showing typing indicator
            messages.scrollTop = messages.scrollHeight;
            
            return typingDiv.id;
        },

        hideTyping: function(typingId) {
            const typingDiv = document.getElementById(typingId);
            if (typingDiv) {
                typingDiv.remove();
            }
        },

        // Add showRelatedQuestions method
        showRelatedQuestions: function(relatedQuestions) {
            const messages = document.getElementById('ezhishi-chat-messages');
            const container = document.createElement('div');
            container.className = 'ezhishi-related-questions';
            container.innerHTML = '<div style="font-size:13px;margin:8px 0 4px 0;color:#007bff;">Related questions:</div>' +
                relatedQuestions.map((q, i) =>
                    `<button class="ezhishi-related-btn" data-q="${encodeURIComponent(q.question)}">• ${q.question}</button>`
                ).join('');
            messages.appendChild(container);
            // Add click listeners
            Array.from(container.getElementsByClassName('ezhishi-related-btn')).forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const question = decodeURIComponent(btn.getAttribute('data-q'));
                    document.getElementById('ezhishi-chat-input').value = question;
                    document.getElementById('ezhishi-chat-send').click();
                });
            });
            // Scroll to show the current Q&A pair when showing related questions
            const userMessages = messages.querySelectorAll('.ezhishi-message-user');
            if (userMessages.length > 0) {
                const lastUserMessage = userMessages[userMessages.length - 1];
                // Scroll to show the last user message and related questions
                lastUserMessage.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                // Fallback: scroll to bottom if no user messages found
                messages.scrollTop = messages.scrollHeight;
            }
        }
    };
})();
