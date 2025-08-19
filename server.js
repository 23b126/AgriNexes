import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await fetch("https://krishimitra-08182025.zapier.app/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",  // change to gpt-4 if available
        messages: [{ role: "user", content: message }]
      })
    });

    const data = await response.json();

    // ✅ Check if OpenAI returned an error
    if (data.error) {
      console.error("OpenAI API error:", data.error);
      return res.status(500).json({ error: data.error.message });
    }

    // ✅ Safely return the AI's reply
    const reply = data.choices?.[0]?.message?.content || "No reply from AI.";
    res.json({ reply });

  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("✅ Server running at http://localhost:5000"));
