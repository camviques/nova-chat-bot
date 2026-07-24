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
        const { message, storeId } = req.body; // Recibimos el mensaje y la tienda de origen

        // Aquí podrías cargar dinámicamente la info de la tienda si lo deseas, 
        // o dejar que actúe como un asistente comercial general altamente persuasivo.
        const systemPrompt = `Eres Nova, un asistente de ventas virtual experto y persuasivo para tiendas de comercio electrónico. Tu objetivo es ayudar a los clientes a encontrar lo que buscan, resolver dudas amablemente y motivar la compra de forma natural.`;

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: message }
            ],
            model: process.env.AI_MODEL || "llama-3.3-70b-versatile",
        });

        res.json({ reply: chatCompletion.choices[0].message.content });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error procesando la solicitud" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor genérico corriendo en puerto ${PORT}`);
});