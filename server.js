const express = require('express');
const cors = require('cors');
const Groq = require('groq-sdk');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post('/api/chat', async (req, res) => {
    try {
        // Aceptamos cualquier nombre común con el que el frontend mande el mensaje
        const userMessage = req.body.message || req.body.text || req.body.prompt;

        // Validamos por si viene totalmente vacío
        if (!userMessage) {
            return res.status(400).json({ error: "El mensaje del usuario está vacío" });
        }

        const systemPrompt = `Eres Nova, un asistente de ventas virtual experto y persuasivo para tiendas de comercio electrónico. Tu objetivo es ayudar a los clientes a encontrar lo que buscan, resolver dudas amablemente y motivar la compra de forma natural.`;

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userMessage } // Aquí ya garantizamos que tiene texto
            ],
            model: process.env.AI_MODEL || "llama-3.3-70b-versatile",
        });

        res.json({ reply: chatCompletion.choices[0].message.content });
    } catch (error) {
        console.error("Error en la API de Groq:", error);
        res.status(500).json({ error: "Error procesando la solicitud en el servidor" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor genérico corriendo en puerto ${PORT}`);
});