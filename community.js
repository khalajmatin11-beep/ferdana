
const users = [
    {
        id: 1,
        name: "آرش",
        role: "برنامه‌نویس وب",
        avatar: "آ",
        messages: [
            { text: "سلام! به جامعه یادگیری خوش اومدی 👋", type: "received" },
            { text: "من بیشتر روی HTML و CSS کار می‌کنم.", type: "received" }
        ]
    },
    {
        id: 2,
        name: "سارا",
        role: "طراح گرافیک",
        avatar: "س",
        messages: [
            { text: "سلام! من به طراحی و خلاقیت علاقه دارم 🎨", type: "received" }
        ]
    },
    {
        id: 3,
        name: "امیر",
        role: "برنامه‌نویس Python",
        avatar: "ا",
        messages: [
            { text: "سلام! این روزها دارم پایتون یاد می‌گیرم.", type: "received" }
        ]
    },
    {
        id: 4,
        name: "نازنین",
        role: "علاقه‌مند به فناوری",
        avatar: "ن",
        messages: [
            { text: "سلام! خوشحالم که اینجا هستم 🌱", type: "received" }
        ]
    },
    {
        id: 5,
        name: "پارسا",
        role: "طراح وب",
        avatar: "پ",
        messages: [
            { text: "سلام! من هم به طراحی سایت علاقه دارم.", type: "received" }
        ]
    }
];


const usersList = document.getElementById("users-list");
const chatTitle = document.getElementById("chat-title");
const chatStatus = document.getElementById("chat-status");
const chatAvatar = document.getElementById("chat-avatar");
const messagesBox = document.getElementById("messages");
const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");
const sendButton = document.getElementById("send-button");

let selectedUser = null;

function renderUsers() {
    usersList.innerHTML = "";

    users.forEach(function(user) {
        const userItem = document.createElement("div");
        userItem.className = "user-item";

        if (selectedUser && selectedUser.id === user.id) {
            userItem.classList.add("active");
        }

        const avatar = document.createElement("div");
        avatar.className = "user-avatar";
        avatar.textContent = user.avatar;

        const info = document.createElement("div");
        info.className = "user-info";

        const name = document.createElement("h3");
        name.textContent = user.name;

        const role = document.createElement("p");
        role.textContent = user.role;

        info.appendChild(name);
        info.appendChild(role);

        userItem.appendChild(avatar);
        userItem.appendChild(info);

        userItem.addEventListener("click", function() {
            openChat(user.id);
        });

        usersList.appendChild(userItem);
    });
}


function openChat(userId) {
    selectedUser = users.find(function(user) {
        return user.id === userId;
    });

    chatTitle.textContent = selectedUser.name;
    chatStatus.textContent = selectedUser.role;
    chatAvatar.textContent = selectedUser.avatar;

    messageInput.disabled = false;
    sendButton.disabled = false;

    renderUsers();
    renderMessages();
}


function renderMessages() {
    messagesBox.innerHTML = "";

    selectedUser.messages.forEach(function(message) {
        const messageElement = document.createElement("div");
        messageElement.className = "message " + message.type;

        const text = document.createElement("span");
        text.textContent = message.text;

        messageElement.appendChild(text);
        messagesBox.appendChild(messageElement);
    });

    messagesBox.scrollTop = messagesBox.scrollHeight;
}


function getAutoReply(text, user) {
    const message = text.trim().toLowerCase();

    if (message.includes("سلام")) {
        return "سلام! خوبی؟ 😊";
    }

    if (message.includes("خوبی")) {
        return "آره ممنون، تو خوبی؟";
    }

    if (message.includes("چیکار") || message.includes("چه کار")) {
        if (user.id === 1) {
            return "دارم روی یک پروژه طراحی وب کار می‌کنم!";
        }

        if (user.id === 2) {
            return "دارم روی یک طرح گرافیکی کار می‌کنم! 🎨";
        }

        if (user.id === 3) {
            return "دارم با پایتون تمرین می‌کنم! 🐍";
        }

        if (user.id === 4) {
            return "دارم درباره فناوری‌های جدید تحقیق می‌کنم!";
        }

        return "دارم چیزهای جدید یاد می‌گیرم!";
    }

    if (message.includes("خداحافظ") || message.includes("فعلا")) {
        return "فعلاً! امیدوارم دوباره صحبت کنیم 👋";
    }

    if (message.includes("ممنون") || message.includes("مرسی")) {
        return "خواهش می‌کنم! 😊";
    }

    if (message.includes("چه خبر")) {
        return "سلامتی! از پروژه‌های خودت چه خبر؟";
    }

    if (message.includes("علاقه")) {
        return "من عاشق یادگیری مهارت‌های جدیدم!";
    }

    if (message.includes("برنامه نویسی") || message.includes("برنامه‌نویسی")) {
        return "برنامه‌نویسی خیلی جذابه! من هم دوست دارم بیشتر یاد بگیرم.";
    }

    return "جالبه! بیشتر برام توضیح می‌دی؟ 😊";
}


messageForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const messageText = messageInput.value.trim();

    if (!messageText || !selectedUser) {
        return;
    }

    const currentUser = selectedUser;

    currentUser.messages.push({
        text: messageText,
        type: "sent"
    });

    renderMessages();

    messageInput.value = "";
    messageInput.focus();

    const reply = getAutoReply(messageText, currentUser);

    sendButton.disabled = true;

    setTimeout(function() {
        currentUser.messages.push({
            text: reply,
            type: "received"
        });

        if (selectedUser === currentUser) {
            renderMessages();
        }

        sendButton.disabled = !selectedUser;
    }, 900);
});


renderUsers();
