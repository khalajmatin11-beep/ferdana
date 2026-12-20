

document.addEventListener("DOMContentLoaded", () => {

    const STORAGE_KEY = "eduverseUser";

   
    function getUser() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error("خطا در خواندن اطلاعات کاربر:", error);
            return null;
        }
    }

    const user = getUser();

    
    if (!user || !user.fullname) return;

    
    const loginButton = document.querySelector(".login-button");

    if (!loginButton) return;

   
    const card = document.createElement("div");
    card.className = "eduverse-membership-card";

    const avatar = document.createElement("div");
    avatar.className = "membership-avatar";
    avatar.textContent = Array.from(user.fullname)[0] || "?";

    const info = document.createElement("div");
    info.className = "membership-info";

    const name = document.createElement("strong");
    name.textContent = user.fullname;

    const username = document.createElement("span");
    username.textContent = "@" + (user.username || "");

    const email = document.createElement("span");
    email.textContent = user.email || "";

    const date = document.createElement("span");
    date.textContent = "عضویت: " + (user.registeredAt || "");

    info.append(name, username, email, date);
    card.append(avatar, info);

    
    loginButton.replaceWith(card);

});

