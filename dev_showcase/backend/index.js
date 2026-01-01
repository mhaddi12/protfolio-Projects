const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const profileData = {
    name: "Haddi",
    role: "Full Stack Developer",
    bio: "Passionate about building scalable mobile and web applications. Expert in Flutter and Node.js.",
    socials: {
        linkedin: "https://linkedin.com/in/haddi",
        github: "https://github.com/haddi"
    }
};

const skillsData = [
    { name: "Flutter", level: 0.95, color: "0xFF02569B" },
    { name: "Node.js", level: 0.85, color: "0xFF339933" },
    { name: "Dart", level: 0.90, color: "0xFF0175C2" },
    { name: "JavaScript", level: 0.88, color: "0xFFF7DF1E" },
    { name: "System Design", level: 0.75, color: "0xFFE34F26" },
];

app.get('/', (req, res) => {
    res.send('Welcome to the Dev Showcase API!');
});

app.get('/api/profile', (req, res) => {
    res.json(profileData);
});

app.get('/api/skills', (req, res) => {
    setTimeout(() => {
        res.json(skillsData);
    }, 800);
});

app.listen(port, () => {
    console.log(`Dev Showcase Backend running at http://localhost:${port}`);
});
