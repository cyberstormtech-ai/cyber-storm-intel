
const express = require("express");
const cors = require("cors");
const { chatWithAI } = require("./server");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        name: "CYBER STORM INTEL AI",
        status: "online"
    });
});

app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                error: "Message is required"
            });
        }

        const reply = await chatWithAI(message);

        res.json({ reply });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            error: "AI service unavailable"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`CYBER STORM AI running on ${PORT}`);
});
