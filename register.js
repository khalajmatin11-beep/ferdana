
document.addEventListener("DOMContentLoaded", () => {

    const USER_KEY = "eduverseUser";
    const DRAFT_KEY = "eduverseRegisterDraft";

    
    const form = document.getElementById("registerForm");

    const fullname = document.getElementById("fullname");
    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirm-password");

    const acceptRules = document.getElementById("acceptRules");
    const registerButton = document.getElementById("registerButton");

    
    const cardName = document.getElementById("cardName");
    const cardUsername = document.getElementById("cardUsername");
    const cardAvatar = document.getElementById("cardAvatar");

    
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");

    if (
        !form || !fullname || !username || !email ||
        !password || !confirmPassword ||
        !acceptRules || !registerButton
    ) {
        console.error("عناصر فرم پیدا نشدند.");
        return;
    }

    let registeredUser = null;

    
    function loadSavedData() {
        try {
            registeredUser = JSON.parse(
                localStorage.getItem(USER_KEY) || "null"
            );

            const draft = JSON.parse(
                localStorage.getItem(DRAFT_KEY) || "null"
            );

            const data = draft || registeredUser;

            if (data) {
                fullname.value = data.fullname || "";
                username.value = data.username || "";
                email.value = data.email || "";
            }

        } catch (error) {
            console.error("خطا در بازیابی اطلاعات:", error);
        }
    }

    
    function saveDraft() {
        const draft = {
            fullname: fullname.value,
            username: username.value,
            email: email.value
        };

        try {
            localStorage.setItem(
                DRAFT_KEY,
                JSON.stringify(draft)
            );
        } catch (error) {
            console.error("خطا در ذخیره پیش‌نویس:", error);
        }
    }

    
    function validEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    }

    function showError(element, message) {
        if (element) element.textContent = message;
    }

    function clearError(element) {
        if (element) element.textContent = "";
    }

    
    function updateRegisterButton() {
        if (registeredUser) {
            registerButton.textContent =
                "ویرایش اطلاعات و ثبت ویرایش";
        } else {
            registerButton.textContent =
                "ایجاد حساب کاربری";
        }
    }

    
    function checkForm() {

        const name = fullname.value.trim();
        const user = username.value.trim();
        const mail = email.value.trim();

        const nameValid =
            Array.from(name.replace(/\s/g, "")).length >= 3;

        const usernameValid = user.length >= 3;
        const emailValid = validEmail(mail);

        if (!nameValid) {
            showError(nameError, "نام باید حداقل ۳ حرف داشته باشد.");
        } else {
            clearError(nameError);
        }

        if (mail && !emailValid) {
            showError(emailError, "ایمیل معتبر وارد کنید.");
        } else {
            clearError(emailError);
        }

        
        let passwordValid = true;
        let confirmValid = true;

        if (!registeredUser) {
            passwordValid = password.value.length >= 8;

            confirmValid =
                confirmPassword.value.length > 0 &&
                password.value === confirmPassword.value;
        } else {
            
            if (password.value || confirmPassword.value) {
                passwordValid = password.value.length >= 8;

                confirmValid =
                    confirmPassword.value.length > 0 &&
                    password.value === confirmPassword.value;
            }
        }

        const valid =
            nameValid &&
            usernameValid &&
            emailValid &&
            passwordValid &&
            confirmValid &&
            acceptRules.checked;

        registerButton.disabled = !valid;

        return valid;
    }

    
    function updateCard() {

        if (cardName) {
            cardName.textContent =
                fullname.value.trim() || "نام شما";
        }

        if (cardUsername) {
            cardUsername.textContent =
                username.value.trim()
                    ? "@" + username.value.trim()
                    : "@username";
        }

        if (cardAvatar) {
            cardAvatar.textContent =
                Array.from(fullname.value.trim())[0] || "?";
        }
    }

    
    [fullname, username, email].forEach(input => {
        input.addEventListener("input", () => {
            saveDraft();
            checkForm();
            updateCard();
        });
    });

    [password, confirmPassword].forEach(input => {
        input.addEventListener("input", checkForm);
    });

    acceptRules.addEventListener("change", checkForm);

    
    form.addEventListener("submit", event => {

        event.preventDefault();

        if (!checkForm()) return;

        try {

            const userData = {
                fullname: fullname.value.trim(),
                username: username.value.trim(),
                email: email.value.trim(),

                registeredAt:
                    registeredUser?.registeredAt ||
                    new Date().toLocaleDateString("fa-IR")
            };

            localStorage.setItem(
                USER_KEY,
                JSON.stringify(userData)
            );

            
            registeredUser = userData;

            localStorage.removeItem(DRAFT_KEY);

            updateRegisterButton();
            updateCard();
            checkForm();

            alert(
                registeredUser.registeredAt
                    ? "اطلاعات عضویت شما با موفقیت ذخیره شد!"
                    : "ثبت‌نام موفق بود!"
            );

            window.location.href = "Untitled-1.html";

        } catch (error) {

            console.error("خطا در ذخیره اطلاعات:", error);

            alert("ذخیره اطلاعات انجام نشد. دوباره تلاش کنید.");

        }
    });

    
    loadSavedData();
    updateCard();
    updateRegisterButton();
    checkForm();

});
