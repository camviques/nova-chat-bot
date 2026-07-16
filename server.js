require('dotenv').config();
const express = require('express');
const { OpenAI } = require('openai');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Configuramos el cliente de OpenAI para que apunte a Groq
const groq = new OpenAI({ 
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1" 
});

app.get('/', (req, res) => {
    res.send('¡Nova está online y funcionando correctamente!');
});
app.post('/api/chat', async (req, res) => {
    const { userMessage } = req.body;

    try {
        const response = await groq.chat.completions.create({
            model: process.env.AI_MODEL, // Este es un modelo rápido y gratuito de Groq
            messages: [
                { role: "system", content: "Eres un asistente de ventas experto para una tienda online." },
                { role: "user", content: userMessage }
            ],
        });

        res.json({ reply: response.choices[0].message.content });
    } catch (error) {
        console.error("Error al conectar con Groq:", error);
        res.status(500).json({ error: "Error al procesar la solicitud con IA" });
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor listo en http://localhost:${PORT}`));