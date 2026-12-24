
/* =================================
   CYBER STORM INTEL
   AI SECURITY ANALYST
================================= */

const CYBER_AI = {
    name: "CYBER STORM AI",
    model: "glm-5.3-flash",
    endpoint: "/api/chat",

    async analyze(message) {
        if (!message || !message.trim()) {
            throw new Error("اكتب سؤالك أولاً");
        }

        const response = await fetch(this.endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message.trim()
            })
        });

        if (!response.ok) {
            throw new Error("تعذر الاتصال بخدمة الذكاء الاصطناعي");
        }

        const data = await response.json();
        return data.reply;
    }
};
