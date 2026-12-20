
const examData = {
    html: {
        title: "HTML و ساختار صفحات وب",
        questions: [
            { q: "HTML مخفف چیست؟", o: ["HyperText Markup Language", "HighText Machine Language", "HyperTool Modern Language", "HomeText Markup Language"], a: 0, e: "HTML زبان نشانه‌گذاری صفحات وب است." },
            { q: "برای ایجاد عنوان اصلی صفحه از کدام تگ استفاده می‌شود؟", o: ["<p>", "<h1>", "<title1>", "<head>"], a: 1, e: "تگ h1 برای مهم‌ترین عنوان محتوای صفحه استفاده می‌شود." },
            { q: "کدام تگ برای ایجاد لینک کاربرد دارد؟", o: ["<link>", "<a>", "<href>", "<url>"], a: 1, e: "تگ a برای ساخت پیوند استفاده می‌شود." },
            { q: "کدام ویژگی آدرس تصویر را مشخص می‌کند؟", o: ["href", "alt", "src", "target"], a: 2, e: "ویژگی src مسیر فایل تصویر را مشخص می‌کند." },
            { q: "کدام تگ برای ساخت فهرست شماره‌دار است؟", o: ["<ul>", "<ol>", "<li>", "<list>"], a: 1, e: "تگ ol یک فهرست شماره‌دار ایجاد می‌کند." },
            { q: "کدام تگ محتوای اصلی صفحه را مشخص می‌کند؟", o: ["<footer>", "<nav>", "<main>", "<aside>"], a: 2, e: "تگ main محتوای اصلی صفحه را دربر می‌گیرد." }
        ]
    },
    css: {
        title: "CSS و زیباسازی سایت",
        questions: [
            { q: "CSS برای چه کاری استفاده می‌شود؟", o: ["ساختار صفحه", "زیباسازی و طراحی صفحه", "ذخیره اطلاعات", "مدیریت سرور"], a: 1, e: "CSS ظاهر و چیدمان صفحات وب را کنترل می‌کند." },
            { q: "برای تغییر رنگ متن از کدام ویژگی استفاده می‌شود؟", o: ["background", "font-size", "color", "text-style"], a: 2, e: "ویژگی color رنگ متن را تغییر می‌دهد." },
            { q: "کدام ویژگی فاصله داخلی یک عنصر را تنظیم می‌کند؟", o: ["margin", "padding", "border", "gap"], a: 1, e: "padding فاصله بین محتوا و مرز عنصر است." },
            { q: "کدام علامت برای انتخاب class در CSS استفاده می‌شود؟", o: ["#", ".", "@", "&"], a: 1, e: "برای انتخاب کلاس از نقطه استفاده می‌کنیم." },
            { q: "کدام ویژگی گوشه‌های عنصر را گرد می‌کند؟", o: ["border-radius", "border-style", "outline", "shadow"], a: 0, e: "border-radius گوشه‌های عنصر را گرد می‌کند." },
            { q: "کدام دستور برای چیدمان انعطاف‌پذیر کاربرد دارد؟", o: ["display: block", "display: flex", "position: static", "float: none"], a: 1, e: "Flexbox برای ساخت چیدمان‌های انعطاف‌پذیر کاربرد دارد." }
        ]
    },
    javascript: {
        title: "JavaScript و برنامه‌نویسی وب",
        questions: [
            { q: "JavaScript بیشتر چه نقشی در صفحات وب دارد؟", o: ["تعامل و پویایی", "ذخیره تصاویر", "طراحی سخت‌افزار", "مدیریت سیستم‌عامل"], a: 0, e: "JavaScript امکان ایجاد تعامل و رفتارهای پویا را فراهم می‌کند." },
            { q: "کدام کلمه برای تعریف متغیر قابل تغییر استفاده می‌شود؟", o: ["const", "let", "static", "fixed"], a: 1, e: "متغیر تعریف‌شده با let می‌تواند مقدار جدید بگیرد." },
            { q: "خروجی console.log(2 + 3) چیست؟", o: ["23", "6", "5", "undefined"], a: 2, e: "عملگر + در این مثال دو عدد را جمع می‌کند." },
            { q: "کدام علامت برای مقایسه برابری دقیق استفاده می‌شود؟", o: ["=", "===", "+=", "!="], a: 1, e: "سه علامت مساوی مقدار و نوع داده را مقایسه می‌کنند." },
            { q: "برای انتخاب عنصر با شناسه مشخص از کدام دستور استفاده می‌شود؟", o: ["getElementById", "getElementsByClass", "queryAll", "selectId"], a: 0, e: "document.getElementById عنصر دارای شناسه مشخص را پیدا می‌کند." },
            { q: "کدام ساختار برای تکرار دستورات کاربرد دارد؟", o: ["if", "for", "switch", "return"], a: 1, e: "حلقه for برای اجرای تکراری دستورات استفاده می‌شود." }
        ]
    },
    python: {
        title: "Python و مبانی برنامه‌نویسی",
        questions: [
            { q: "برای نمایش متن در Python از چه دستوری استفاده می‌شود؟", o: ["show()", "print()", "writeText()", "displayText()"], a: 1, e: "تابع print برای نمایش خروجی استفاده می‌شود." },
            { q: "نوع داده 25 در پایتون چیست؟", o: ["str", "float", "int", "bool"], a: 2, e: "اعداد صحیح در Python از نوع int هستند." },
            { q: "کدام نماد برای نوشتن توضیح تک‌خطی در Python است؟", o: ["//", "#", "/*", "<!--"], a: 1, e: "علامت # برای نوشتن توضیحات در کد پایتون استفاده می‌شود." },
            { q: "خروجی 10 % 3 چیست؟", o: ["3", "1", "0", "10"], a: 1, e: "عملگر درصد باقی‌مانده تقسیم را برمی‌گرداند." },
            { q: "کدام ساختار برای تصمیم‌گیری استفاده می‌شود؟", o: ["for", "while", "if", "print"], a: 2, e: "if برای اجرای شرطی دستورات استفاده می‌شود." },
            { q: "کدام نوع داده برای مقدار درست یا نادرست است؟", o: ["int", "str", "list", "bool"], a: 3, e: "نوع داده bool دو مقدار True و False دارد." }
        ]
    },
    algorithm: {
        title: "الگوریتم و تفکر منطقی",
        questions: [
            { q: "الگوریتم چیست؟", o: ["یک زبان برنامه‌نویسی", "مجموعه‌ای از مراحل برای حل مسئله", "یک قطعه سخت‌افزار", "یک نوع فایل"], a: 1, e: "الگوریتم مراحل منظم و مشخص حل یک مسئله است." },
            { q: "عدد بعدی در دنباله 2، 4، 6، 8 چیست؟", o: ["9", "10", "12", "14"], a: 1, e: "در هر مرحله عدد 2 واحد افزایش پیدا می‌کند." },
            { q: "کدام مورد برای نمایش تصویری الگوریتم کاربرد دارد؟", o: ["نمودار جریان", "فایل صوتی", "جدول رنگ", "تصویر پس‌زمینه"], a: 0, e: "فلوچارت مراحل الگوریتم را به شکل تصویری نشان می‌دهد." },
            { q: "اگر 3 بار عدد 2 را به 5 اضافه کنیم، حاصل چیست؟", o: ["8", "10", "11", "15"], a: 2, e: "5 + 2 + 2 + 2 برابر 11 است." },
            { q: "کدام ساختار برای تکرار یک عملیات مناسب است؟", o: ["حلقه", "متغیر", "تابع چاپ", "رشته"], a: 0, e: "حلقه‌ها برای تکرار دستورات استفاده می‌شوند." },
            { q: "در الگوریتم، شرط چه کاربردی دارد؟", o: ["تغییر رنگ", "انتخاب مسیر بر اساس وضعیت", "ذخیره تصویر", "افزایش حافظه"], a: 1, e: "شرط مشخص می‌کند بر اساس نتیجه بررسی کدام مسیر اجرا شود." }
        ]
    },
    graphic: {
        title: "طراحی گرافیک و رنگ‌شناسی",
        questions: [
            { q: "کدام ترکیب رنگی از ترکیب قرمز و زرد به دست می‌آید؟", o: ["سبز", "نارنجی", "بنفش", "آبی"], a: 1, e: "ترکیب قرمز و زرد در مدل رنگی سنتی، نارنجی ایجاد می‌کند." },
            { q: "کدام فرمت معمولاً برای تصاویر شفاف مناسب است؟", o: ["PNG", "TXT", "MP3", "DOCX"], a: 0, e: "فرمت PNG از شفافیت پشتیبانی می‌کند." },
            { q: "RGB از چه رنگ‌هایی تشکیل شده است؟", o: ["قرمز، سبز، آبی", "زرد، قرمز، سفید", "مشکی، سفید، خاکستری", "آبی، زرد، بنفش"], a: 0, e: "RGB مخفف Red، Green و Blue است." },
            { q: "کدام اصل به نظم عناصر در صفحه کمک می‌کند؟", o: ["تراز یا Alignment", "فشرده‌سازی", "برنامه‌نویسی", "رمزگذاری"], a: 0, e: "تراز مناسب باعث نظم بصری عناصر می‌شود." },
            { q: "کدام فرمت برای لوگوی برداری مناسب است؟", o: ["SVG", "MP4", "WAV", "BMP"], a: 0, e: "SVG یک فرمت برداری است و برای لوگو کاربرد زیادی دارد." },
            { q: "کنتراست در طراحی به چه معناست؟", o: ["شباهت کامل عناصر", "تفاوت قابل مشاهده بین عناصر", "حذف همه رنگ‌ها", "کوچک کردن تصاویر"], a: 1, e: "کنتراست تفاوت عناصر را برای ایجاد تمایز بصری نشان می‌دهد." }
        ]
    },
    computer: {
        title: "سخت‌افزار و نرم‌افزار",
        questions: [
            { q: "CPU چه وظیفه‌ای دارد؟", o: ["پردازش دستورها", "نمایش تصویر روی کاغذ", "ذخیره دائمی فایل‌ها", "تولید صدا"], a: 0, e: "CPU واحد پردازش مرکزی رایانه است." },
            { q: "کدام قطعه اطلاعات را به صورت موقت نگهداری می‌کند؟", o: ["HDD", "RAM", "DVD", "فلش"], a: 1, e: "RAM حافظه موقت رایانه است." },
            { q: "کدام مورد سیستم‌عامل است؟", o: ["Windows", "Photoshop", "Chrome", "PowerPoint"], a: 0, e: "Windows یک سیستم‌عامل است." },
            { q: "کدام وسیله برای ورود اطلاعات استفاده می‌شود؟", o: ["مانیتور", "بلندگو", "صفحه‌کلید", "پروژکتور"], a: 2, e: "صفحه‌کلید یک ابزار ورودی است." },
            { q: "واحد اندازه‌گیری ظرفیت حافظه چیست؟", o: ["متر", "بایت", "ثانیه", "وات"], a: 1, e: "بایت و واحدهای بزرگ‌تر آن برای اندازه‌گیری داده استفاده می‌شوند." },
            { q: "کدام قطعه برای پردازش گرافیکی کاربرد دارد؟", o: ["GPU", "RAM", "کیبورد", "میکروفون"], a: 0, e: "GPU واحد پردازش گرافیکی است." }
        ]
    },
    logic: {
        title: "هوش، دقت و حل معما",
        questions: [
            { q: "عدد بعدی در دنباله 1، 4، 9، 16 چیست؟", o: ["20", "25", "24", "36"], a: 1, e: "این اعداد مربع اعداد طبیعی هستند؛ عدد بعدی 5 به توان 2 یعنی 25 است." },
            { q: "اگر امروز دوشنبه باشد، 10 روز دیگر چه روزی است؟", o: ["چهارشنبه", "پنجشنبه", "جمعه", "شنبه"], a: 1, e: "10 روز برابر یک هفته و 3 روز است؛ دوشنبه به پنجشنبه می‌رسد." },
            { q: "کدام عدد با بقیه متفاوت است؟ 2، 4، 8، 10، 16", o: ["2", "4", "10", "16"], a: 2, e: "همه اعداد به جز 10 توان‌های عدد 2 هستند." },
            { q: "اگر 5 ماشین در 5 دقیقه 5 قطعه بسازند، 10 ماشین در 5 دقیقه چند قطعه می‌سازند؟", o: ["5", "10", "15", "20"], a: 1, e: "هر ماشین در 5 دقیقه یک قطعه می‌سازد؛ پس 10 ماشین 10 قطعه می‌سازند." },
            { q: "عدد گمشده چیست؟ 3، 6، 12، 24، ؟", o: ["30", "36", "48", "50"], a: 2, e: "هر عدد دو برابر عدد قبلی است." },
            { q: "اگر همه گل‌ها گیاه باشند و رز یک گل باشد، کدام نتیجه درست است؟", o: ["رز گیاه است", "هر گیاهی رز است", "رز گل نیست", "هیچ نتیجه‌ای نداریم"], a: 0, e: "چون همه گل‌ها گیاه هستند و رز گل است، رز نیز گیاه است." }
        ]
    }
};

const examGrid = document.getElementById("exam-grid");
const examSearch = document.getElementById("exam-search");
const categoryFilter = document.getElementById("category-filter");
const difficultyFilter = document.getElementById("difficulty-filter");
const examCount = document.getElementById("exam-count");
const noResults = document.getElementById("no-results");
const examSection = document.getElementById("exam-list");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const quizTitle = document.getElementById("quiz-title");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-button");
const progressBar = document.getElementById("quiz-progress-bar");
const resultText = document.getElementById("result-text");
const startButton = document.getElementById("start-button");
const dailyButton = document.getElementById("daily-exam-button");
const comprehensiveButton = document.getElementById("comprehensive-exam-button");
const restartButton = document.getElementById("restart-button");

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedAnswer = null;
let answerLocked = false;
let currentExamId = "";

function getSavedResults() {
    try {
        return JSON.parse(localStorage.getItem("fardanaExamResults")) || {};
    } catch {
        return {};
    }
}

function saveResult(examId, newScore) {
    const results = getSavedResults();
    const previous = results[examId] || { best: 0, attempts: 0 };

    results[examId] = {
        best: Math.max(previous.best, newScore),
        attempts: previous.attempts + 1,
        lastScore: newScore
    };

    localStorage.setItem("fardanaExamResults", JSON.stringify(results));
}

function filterExams() {
    const searchValue = examSearch.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedDifficulty = difficultyFilter.value;
    const cards = [...examGrid.querySelectorAll(".exam-card")];

    let visibleCount = 0;

    cards.forEach(card => {
        const title = card.textContent.toLowerCase();
        const category = card.dataset.category;
        const difficulty = card.dataset.difficulty;

        const matchesSearch = title.includes(searchValue);
        const matchesCategory = selectedCategory === "all" || category === selectedCategory;
        const matchesDifficulty = selectedDifficulty === "all" || difficulty === selectedDifficulty;
        const visible = matchesSearch && matchesCategory && matchesDifficulty;

        card.hidden = !visible;

        if (visible) visibleCount++;
    });

    examCount.textContent = `${visibleCount} آزمون`;
    noResults.hidden = visibleCount !== 0;
}

function shuffleQuestions(questions) {
    const shuffled = [...questions];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function startExam(examId) {
    if (!examData[examId]) return;

    currentExamId = examId;
    currentQuestions = [...examData[examId].questions];
    currentIndex = 0;
    score = 0;
    quizTitle.textContent = examData[examId].title;

    showQuiz();
}

function startDailyExam() {
    const ids = Object.keys(examData);
    const dayNumber = Math.floor(Date.now() / 86400000);
    const selectedId = ids[dayNumber % ids.length];

    currentExamId = "daily";
    currentQuestions = [...examData[selectedId].questions];
    currentIndex = 0;
    score = 0;
    quizTitle.textContent = "آزمون روزانه فردانا";

    showQuiz();
}

function startComprehensiveExam() {
    const allQuestions = Object.values(examData).flatMap(exam => exam.questions);

    currentExamId = "comprehensive";
    currentQuestions = shuffleQuestions(allQuestions).slice(0, 10);
    currentIndex = 0;
    score = 0;
    quizTitle.textContent = "آزمون جامع فردانا";

    showQuiz();
}

function showQuiz() {
    examSection.hidden = true;
    resultSection.hidden = true;
    quizSection.hidden = false;

    renderQuestion();

    quizSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderQuestion() {
    const question = currentQuestions[currentIndex];

    selectedAnswer = null;
    answerLocked = false;

    questionNumber.textContent = `سؤال ${currentIndex + 1} از ${currentQuestions.length}`;
    questionText.textContent = question.q;
    optionsContainer.innerHTML = "";

    question.o.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "option-button";
        button.textContent = option;

        button.addEventListener("click", () => selectAnswer(index));

        optionsContainer.appendChild(button);
    });

    progressBar.style.width = `${(currentIndex / currentQuestions.length) * 100}%`;
    nextButton.disabled = true;
    nextButton.textContent = currentIndex === currentQuestions.length - 1 ? "مشاهده نتیجه" : "سؤال بعدی";
}

function selectAnswer(index) {
    if (answerLocked) return;

    answerLocked = true;
    selectedAnswer = index;

    const question = currentQuestions[currentIndex];
    const buttons = [...optionsContainer.querySelectorAll(".option-button")];

    buttons.forEach((button, buttonIndex) => {
        button.disabled = true;

        if (buttonIndex === question.a) {
            button.classList.add("correct");
        } else if (buttonIndex === selectedAnswer) {
            button.classList.add("incorrect");
        }
    });

    if (selectedAnswer === question.a) {
        score++;
    }

    const explanation = document.createElement("p");
    explanation.className = "answer-explanation";
    explanation.textContent = question.e;

    optionsContainer.appendChild(explanation);
    nextButton.disabled = false;
}

function nextQuestion() {
    if (!answerLocked) return;

    currentIndex++;

    if (currentIndex < currentQuestions.length) {
        renderQuestion();
    } else {
        finishExam();
    }
}

function finishExam() {
    quizSection.hidden = true;
    resultSection.hidden = false;

    const percentage = Math.round((score / currentQuestions.length) * 100);

    resultText.textContent = `از ${currentQuestions.length} سؤال، به ${score} سؤال پاسخ درست دادی. امتیاز تو ${percentage} از ۱۰۰ است.`;

    saveResult(currentExamId, percentage);

    progressBar.style.width = "100%";
    resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function returnToExams() {
    resultSection.hidden = true;
    quizSection.hidden = true;
    examSection.hidden = false;

    examSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

examSearch.addEventListener("input", filterExams);
categoryFilter.addEventListener("change", filterExams);
difficultyFilter.addEventListener("change", filterExams);

startButton.addEventListener("click", () => {
    examSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

dailyButton.addEventListener("click", startDailyExam);
comprehensiveButton.addEventListener("click", startComprehensiveExam);
nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", returnToExams);

examGrid.addEventListener("click", event => {
    const button = event.target.closest(".exam-button");

    if (!button) return;

    startExam(button.dataset.exam);
});

filterExams();
