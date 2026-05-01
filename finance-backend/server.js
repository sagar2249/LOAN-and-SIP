const express = require('express');
const cors = require('cors');
const Groq = require('groq-sdk');

const app = express();
app.use(cors()); 
app.use(express.json());

// Initialize Groq with your key
const groq = new Groq({ 
    apiKey: '...........YOUR API KEY.............' 
});

app.post('/chat', async (req, res) => {
    try {
        const { message } = req.body;
        
        const completion = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "system", content: "You are a professional Indian Finance Expert." },
                { role: "user", content: message }
            ],
        });

        // FIXED PATH: added [0] here
        res.json({ reply: completion.choices[0].message.content });
        
    } catch (error) {
        console.error("Groq API Error:", error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => console.log('Backend running on http://localhost:3000'));
