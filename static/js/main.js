// ── Demo Chat ────────────────────────────────────────

const chatBody = document.getElementById("chatBody");
const demoInput = document.getElementById("demoInput");

// Sample answers for demo (no API call needed on landing page)
const demoAnswers = {
    "default": "I found relevant information in your HR policy documents. Please open the full chatbot for a detailed answer.",
    "leave":   "According to the Leave Policy document, employees are entitled to 12 days of sick leave and 10 days of casual leave per calendar year. Leaves cannot be carried forward.",
    "wfh":     "As per the Attendance Policy, employees may work from home up to 2 days per week with prior manager approval. Core hours of 10am–4pm must be maintained.",
    "notice":  "The Resignation Policy states a notice period of 30 days for all employees. Senior roles may require up to 60 days notice.",
    "salary":  "Salary is credited on the last working day of each month. The structure includes basic pay, HRA, and performance bonus as per the Benefits document.",
    "dress":   "The Code of Conduct requires business casual attire on client-facing days and smart casual otherwise. Fridays are casual dress days."
};

function getAnswer(question) {
    const q = question.toLowerCase();
    if (q.includes("leave") || q.includes("sick") || q.includes("casual")) return demoAnswers.leave;
    if (q.includes("wfh") || q.includes("work from home") || q.includes("remote")) return demoAnswers.wfh;
    if (q.includes("notice") || q.includes("resign")) return demoAnswers.notice;
    if (q.includes("salary") || q.includes("pay") || q.includes("benefits")) return demoAnswers.salary;
    if (q.includes("dress") || q.includes("attire") || q.includes("code of conduct")) return demoAnswers.dress;
    return demoAnswers.default;
}

function addMessage(text, role) {
    const msg = document.createElement("div");
    msg.className = `chat-msg ${role}`;

    const avatar = document.createElement("div");
    avatar.className = "msg-avatar";
    avatar.textContent = role === "bot" ? "🤖" : "👤";

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    bubble.textContent = text;

    msg.appendChild(avatar);
    msg.appendChild(bubble);
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function addTyping() {
    const msg = document.createElement("div");
    msg.className = "chat-msg bot typing";
    msg.id = "typing";

    const avatar = document.createElement("div");
    avatar.className = "msg-avatar";
    avatar.textContent = "🤖";

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    bubble.textContent = "Searching policy documents...";

    msg.appendChild(avatar);
    msg.appendChild(bubble);
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function removeTyping() {
    const t = document.getElementById("typing");
    if (t) t.remove();
}

function sendDemo() {
    const question = demoInput.value.trim();
    if (!question) return;

    // Add user message
    addMessage(question, "user");
    demoInput.value = "";

    // Show typing
    addTyping();

    // Simulate response delay
    setTimeout(() => {
        removeTyping();
        const answer = getAnswer(question);
        addMessage(answer, "bot");
    }, 1200);
}

// Enter key support
demoInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") sendDemo();
});

// ── Scroll animations ────────────────────────────────
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = "fadeUp 0.6s ease both";
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll(".feature-card, .step, .stat-item").forEach(el => {
    el.style.opacity = "0";
    observer.observe(el);
});