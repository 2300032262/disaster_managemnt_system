/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  chatbot.js - PART 1
=========================================================*/

"use strict";

/*=========================================================
    DOM ELEMENTS
=========================================================*/

const chatbot =
    document.getElementById("chatbot");

const chatBody =
    document.getElementById("chatBody");

const chatInput =
    document.getElementById("chatInput");

const sendButton =
    document.getElementById("sendMessage");

const chatToggle =
    document.getElementById("chatToggle");

const chatClose =
    document.getElementById("chatClose");

/*=========================================================
    CHAT DATABASE
=========================================================*/

const chatbotReplies = {

    hello:
        "👋 Hello! How can I help you today?",

    hi:
        "👋 Hi! Stay safe. Ask me anything about disasters.",

    help:
        "🚨 I can provide emergency guidance, weather updates, shelter information and emergency contacts.",

    flood:
        "🌊 Move to higher ground immediately and avoid flooded roads.",

    cyclone:
        "🌀 Stay indoors, secure windows, and keep emergency supplies ready.",

    earthquake:
        "🏠 Drop, Cover, and Hold On. Stay away from windows.",

    fire:
        "🔥 Evacuate immediately and call the Fire Service (101).",

    ambulance:
        "🚑 Call Ambulance: 108",

    police:
        "🚓 Call Police: 100",

    emergency:
        "☎ National Emergency Number: 112",

    shelter:
        "🏕 Open the Shelters page to find the nearest safe shelter.",

    weather:
        "☁ Check the Weather page for live forecasts and alerts.",

    thanks:
        "😊 You're welcome! Stay safe.",

    bye:
        "👋 Goodbye! Stay safe and take care."

};

/*=========================================================
    OPEN CHATBOT
=========================================================*/

function openChatbot() {

    chatbot?.classList.add("show");

}

/*=========================================================
    CLOSE CHATBOT
=========================================================*/

function closeChatbot() {

    chatbot?.classList.remove("show");

}

/*=========================================================
    ADD MESSAGE
=========================================================*/

function addMessage(message, sender) {

    if (!chatBody) return;

    const messageBox =

        document.createElement("div");

    messageBox.className =

        `chat-message ${sender}`;

    messageBox.innerHTML =

        `<p>${message}</p>`;

    chatBody.appendChild(messageBox);

    chatBody.scrollTop =

        chatBody.scrollHeight;

}

/*=========================================================
    BOT RESPONSE
=========================================================*/

function getBotReply(text) {

    text = text.toLowerCase();

    for (const keyword in chatbotReplies) {

        if (text.includes(keyword)) {

            return chatbotReplies[keyword];

        }

    }

    return "🤖 Sorry, I couldn't understand that. Please ask about disasters, weather, shelters or emergency services.";

}

/*=========================================================
    SEND MESSAGE
=========================================================*/

function sendMessage() {

    if (!chatInput) return;

    const text =

        chatInput.value.trim();

    if (!text) return;

    addMessage(text, "user");

    chatInput.value = "";

    setTimeout(() => {

        const reply =

            getBotReply(text);

        addMessage(reply, "bot");

    }, 700);

}

/*=========================================================
    EVENTS
=========================================================*/

chatToggle?.addEventListener(

    "click",

    openChatbot

);

chatClose?.addEventListener(

    "click",

    closeChatbot

);

sendButton?.addEventListener(

    "click",

    sendMessage

);

chatInput?.addEventListener(

    "keypress",

    event => {

        if (event.key === "Enter") {

            sendMessage();

        }

    }

);

/*=========================================================
    END OF PART 1
=========================================================*/


/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  chatbot.js - PART 2
=========================================================*/

"use strict";

/*=========================================================
    CHAT HISTORY
=========================================================*/

const chatHistory = [];

/*=========================================================
    CURRENT TIME
=========================================================*/

function getCurrentTime() {

    return new Date().toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

    });

}

/*=========================================================
    ADD MESSAGE WITH TIMESTAMP
=========================================================*/

function addMessage(message, sender) {

    if (!chatBody) return;

    const messageBox =

        document.createElement("div");

    messageBox.className =

        `chat-message ${sender}`;

    messageBox.innerHTML = `

        <div class="message-content">

            <p>${message}</p>

            <span class="message-time">

                ${getCurrentTime()}

            </span>

        </div>

    `;

    chatBody.appendChild(messageBox);

    chatBody.scrollTop =

        chatBody.scrollHeight;

    chatHistory.push({

        sender,

        message,

        time: getCurrentTime()

    });

}

/*=========================================================
    TYPING ANIMATION
=========================================================*/

function showTyping() {

    if (!chatBody) return;

    const typing =

        document.createElement("div");

    typing.className =

        "chat-message bot typing";

    typing.id =

        "typingIndicator";

    typing.innerHTML = `

        <span></span>

        <span></span>

        <span></span>

    `;

    chatBody.appendChild(typing);

    chatBody.scrollTop =

        chatBody.scrollHeight;

}

function hideTyping() {

    document

        .getElementById("typingIndicator")

        ?.remove();

}

/*=========================================================
    WELCOME MESSAGE
=========================================================*/

function showWelcomeMessage() {

    if (

        chatHistory.length > 0

    ) {

        return;

    }

    addMessage(

        "👋 Welcome to the Disaster Management Assistant. Ask me about disasters, shelters, weather, or emergency services.",

        "bot"

    );

}

/*=========================================================
    QUICK REPLIES
=========================================================*/

const quickReplies = [

    "Emergency",

    "Flood",

    "Cyclone",

    "Earthquake",

    "Shelter",

    "Weather"

];

function renderQuickReplies() {

    const container =

        document.getElementById("quickReplies");

    if (!container) return;

    container.innerHTML = "";

    quickReplies.forEach(reply => {

        const button =

            document.createElement("button");

        button.className =

            "quick-reply-btn";

        button.textContent =

            reply;

        button.addEventListener(

            "click",

            () => {

                chatInput.value =

                    reply;

                sendMessage();

            }

        );

        container.appendChild(button);

    });

}

/*=========================================================
    OVERRIDE SEND MESSAGE
=========================================================*/

function sendMessage() {

    const text =

        chatInput?.value.trim();

    if (!text) return;

    addMessage(text, "user");

    chatInput.value = "";

    showTyping();

    setTimeout(() => {

        hideTyping();

        addMessage(

            getBotReply(text),

            "bot"

        );

    }, 1000);

}

/*=========================================================
    INITIALIZATION
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        showWelcomeMessage();

        renderQuickReplies();

    }

);

/*=========================================================
    END OF PART 2
=========================================================*/


/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  chatbot.js - PART 3
=========================================================*/

"use strict";

/*=========================================================
    VOICE INPUT
=========================================================*/

let recognition = null;

if (

    "webkitSpeechRecognition" in window ||

    "SpeechRecognition" in window

) {

    const SpeechRecognition =

        window.SpeechRecognition ||

        window.webkitSpeechRecognition;

    recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.continuous = false;

    recognition.interimResults = false;

    recognition.onresult = event => {

        const transcript =

            event.results[0][0].transcript;

        if (chatInput) {

            chatInput.value = transcript;

        }

        sendMessage();

    };

    recognition.onerror = error => {

        console.error(

            "Speech Recognition Error:",

            error

        );

    };

}

function startVoiceInput() {

    if (!recognition) {

        alert("Voice recognition is not supported.");

        return;

    }

    recognition.start();

}

document
    .getElementById("voiceButton")
    ?.addEventListener(

        "click",

        startVoiceInput

    );

/*=========================================================
    DOWNLOAD CHAT
=========================================================*/

function downloadChat() {

    const text = chatHistory.map(item =>

        `[${item.time}] ${item.sender.toUpperCase()}: ${item.message}`

    ).join("\n");

    const blob = new Blob(

        [text],

        {

            type: "text/plain"

        }

    );

    const url =

        URL.createObjectURL(blob);

    const link =

        document.createElement("a");

    link.href = url;

    link.download =

        "chat-history.txt";

    link.click();

    URL.revokeObjectURL(url);

}

/*=========================================================
    SEARCH CHAT
=========================================================*/

function searchChat(keyword) {

    keyword = keyword.toLowerCase();

    return chatHistory.filter(item =>

        item.message

            .toLowerCase()

            .includes(keyword)

    );

}

/*=========================================================
    AUTO SUGGESTIONS
=========================================================*/

const suggestions = [

    "Flood Safety",

    "Cyclone Tips",

    "Earthquake Guide",

    "Emergency Numbers",

    "Nearest Shelter",

    "Weather Alert",

    "First Aid",

    "Evacuation"

];

function showSuggestions() {

    const list =

        document.getElementById("suggestionList");

    if (!list) return;

    list.innerHTML = "";

    suggestions.forEach(text => {

        const item =

            document.createElement("div");

        item.className =

            "suggestion-item";

        item.textContent = text;

        item.addEventListener(

            "click",

            () => {

                chatInput.value = text;

                list.innerHTML = "";

            }

        );

        list.appendChild(item);

    });

}

chatInput?.addEventListener(

    "focus",

    showSuggestions

);

chatInput?.addEventListener(

    "blur",

    () => {

        setTimeout(() => {

            document
                .getElementById("suggestionList")
                ?.replaceChildren();

        }, 200);

    }

);

/*=========================================================
    CHAT STATISTICS
=========================================================*/

function chatStatistics() {

    const stats = {

        totalMessages: chatHistory.length,

        userMessages:

            chatHistory.filter(

                item => item.sender === "user"

            ).length,

        botMessages:

            chatHistory.filter(

                item => item.sender === "bot"

            ).length

    };

    console.table(stats);

    return stats;

}

/*=========================================================
    BUTTON EVENTS
=========================================================*/

document
    .getElementById("downloadChat")
    ?.addEventListener(

        "click",

        downloadChat

    );

/*=========================================================
    END OF PART 3
=========================================================*/


/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  chatbot.js - PART 4
=========================================================*/

"use strict";

/*=========================================================
    LOCAL STORAGE
=========================================================*/

const CHAT_STORAGE_KEY = "disaster_chat_history";

function saveChatHistory() {

    localStorage.setItem(

        CHAT_STORAGE_KEY,

        JSON.stringify(chatHistory)

    );

}

function loadChatHistory() {

    const data =

        localStorage.getItem(CHAT_STORAGE_KEY);

    if (!data) return;

    try {

        const history = JSON.parse(data);

        chatHistory.length = 0;

        chatHistory.push(...history);

        if (chatBody) {

            chatBody.innerHTML = "";

            history.forEach(item => {

                const box = document.createElement("div");

                box.className =

                    `chat-message ${item.sender}`;

                box.innerHTML = `

                    <div class="message-content">

                        <p>${item.message}</p>

                        <span class="message-time">

                            ${item.time}

                        </span>

                    </div>

                `;

                chatBody.appendChild(box);

            });

            chatBody.scrollTop =

                chatBody.scrollHeight;

        }

    }

    catch (error) {

        console.error(

            "Failed to load chat history.",

            error

        );

    }

}

/*=========================================================
    EXPORT CHAT HISTORY
=========================================================*/

function exportChatHistory() {

    const text = chatHistory.map(item =>

        `[${item.time}] ${item.sender.toUpperCase()}: ${item.message}`

    ).join("\n");

    const blob = new Blob(

        [text],

        {

            type: "text/plain"

        }

    );

    const url =

        URL.createObjectURL(blob);

    const link =

        document.createElement("a");

    link.href = url;

    link.download =

        "chat-history.txt";

    link.click();

    URL.revokeObjectURL(url);

}

/*=========================================================
    CLEAR CHAT
=========================================================*/

function clearChatHistory() {

    if (

        !confirm(

            "Clear all chat history?"

        )

    ) {

        return;

    }

    chatHistory.length = 0;

    localStorage.removeItem(

        CHAT_STORAGE_KEY

    );

    if (chatBody) {

        chatBody.innerHTML = "";

    }

    showWelcomeMessage();

}

/*=========================================================
    AUTO SAVE
=========================================================*/

window.addEventListener(

    "beforeunload",

    saveChatHistory

);

/*=========================================================
    KEYBOARD SHORTCUTS
=========================================================*/

document.addEventListener(

    "keydown",

    event => {

        if (

            event.ctrlKey &&

            event.key.toLowerCase() === "l"

        ) {

            event.preventDefault();

            clearChatHistory();

        }

        if (

            event.ctrlKey &&

            event.key.toLowerCase() === "e"

        ) {

            event.preventDefault();

            exportChatHistory();

        }

        if (

            event.ctrlKey &&

            event.key.toLowerCase() === "m"

        ) {

            event.preventDefault();

            openChatbot();

        }

        if (

            event.key === "Escape"

        ) {

            closeChatbot();

        }

    }

);

/*=========================================================
    BUTTON EVENTS
=========================================================*/

document
    .getElementById("clearChat")
    ?.addEventListener(

        "click",

        clearChatHistory

    );

document
    .getElementById("exportChat")
    ?.addEventListener(

        "click",

        exportChatHistory

    );

/*=========================================================
    INITIALIZATION
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        loadChatHistory();

        renderQuickReplies();

        chatStatistics();

        if (

            chatHistory.length === 0

        ) {

            showWelcomeMessage();

        }

    }

);

/*=========================================================
    GLOBAL FUNCTIONS
=========================================================*/

window.openChatbot = openChatbot;
window.closeChatbot = closeChatbot;
window.sendMessage = sendMessage;
window.clearChatHistory = clearChatHistory;
window.exportChatHistory = exportChatHistory;
window.chatStatistics = chatStatistics;
window.startVoiceInput = startVoiceInput;

/*=========================================================
    END OF chatbot.js
=========================================================*/