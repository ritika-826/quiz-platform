require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const Groq = require('groq-sdk');

const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const quizRoutes = require('./routes/quizRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

/* =========================
   DATABASE
========================= */
connectDB();

/* =========================
   MIDDLEWARE
========================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =========================
   AI CLIENT
========================= */
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

/* =========================
   FRONTEND STATIC FILES
   (IMPORTANT FOR K8s/Docker)
========================= */
const frontendPath = path.join(__dirname, '../frontend');

app.use(express.static(frontendPath));

/* =========================
   ROUTES
========================= */
app.use('/api/auth', authRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/admin', adminRoutes);

/* =========================
   AI ROUTE
========================= */
app.post('/api/ai/suggest', async (req, res) => {

    const topic = req.body.topic;

    console.log("AI route hit:", topic);

    try {

        const completion = await groq.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: [
                {
                    role: "user",
                   content: `
Generate 5 smart MCQ quiz questions about ${topic}.

Format:
1. Question
2. Question
3. Question
4. Question
5. Question

Do not include answers.
`
                }
            ]
        });

        res.json({
            suggestion: completion.choices[0].message.content
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            suggestion: "AI suggestion failed"
        });
    }
});

/* =========================
   FRONTEND ROUTES FIX
   (IMPORTANT: prevents ENOENT)
========================= */

/* Home */
app.get('/', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
});

/* Quiz page */
app.get('/quiz', (req, res) => {
    res.sendFile(path.join(frontendPath, 'quiz.html'));
});

/* Admin page */
app.get('/admin', (req, res) => {
    res.sendFile(path.join(frontendPath, 'admin.html'));
});

/* Optional: fallback route (SPA-safe) */
app.use((req, res) => {

    res.sendFile(
        path.join(frontendPath, 'index.html')
    );

});

/* =========================
   START SERVER
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});