
/* =================================
   CYBER STORM INTEL
   SECURE AI SERVER
================================= */

const OLLAMA_URL = "https://ollama.com/api/chat";

async function chatWithAI(message) {
    if (!process.env.OLLAMA_API_KEY) {
        throw new Error("API key is not configured");
    }

    const response = await fetch(OLLAMA_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization":
                `Bearer ${process.env.OLLAMA_API_KEY}`
        },
        body: JSON.stringify({
            model: "glm-5.3-flash",
            messages: [
                {
                    role: "system",
                    content:
                        "You are CYBER STORM AI, a professional cybersecurity assistant. Answer in Arabic."
                },
                {
                    role: "user",
                    content: message
                }
            ],
            stream: false
        })
    });

    if (!response.ok) {
        throw new Error("Ollama request failed");
    }

    const data = await response.json();

    return data.message.content;
}

module.exports = { chatWithAI };
