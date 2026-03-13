const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Par défaut vide sur XAMPP
    database: 'auth_system'
});

// --- INSCRIPTION ---
app.post('/register', async (req, res) => {
    const { nom, prenom, email, password, date } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO utilisateurs (nom, prenom, email, password, date_naissance) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [nom, prenom, email, hashedPassword, date], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur ou email déjà utilisé" });
        res.status(201).json({ message: "Utilisateur créé !" });
    });
});

// --- CONNEXION ---
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    db.query("SELECT * FROM utilisateurs WHERE email = ?", [email], async (err, results) => {
        if (err || results.length === 0) return res.status(401).json({ message: "Utilisateur non trouvé" });

        const user = results[0];
        const match = await bcrypt.compare(password, user.password);

        if (!match) return res.status(401).json({ message: "Mot de passe incorrect" });

        const token = jwt.sign({ id: user.id }, 'VOTRE_CLE_SECRETE', { expiresIn: '30d' });
        res.json({ message: "Succès", token, user: { nom: user.nom, prenom: user.prenom } });
    });
});

app.listen(5000, () => console.log("Serveur lancé sur le port 5000"));