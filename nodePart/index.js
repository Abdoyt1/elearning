const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());

// Exemple de données (cours)
let cours = [
    { id: 1,image:'Laravel.jpg',titre: 'Développement Laravel Complet', description: 'Apprenez Laravel dans une formation intellegent,moderne et riche',lecons:24,duree:12,participants:850,rating:4.9},
    { id: 2,image:'python.jpg',titre: 'Programmation Python', description: 'Maitrizez Python depuis les bases,jusquaux projets avancés et automatisé',lecons:24,duree:12,participants:850,rating:4.9},
    { id: 3,image:'React.jpg',titre: 'React et frontend Moderne', description: 'Construisez des applications dynamiques avec React, Tailwind et bonnes pratiques.',lecons:24,duree:12,participants:850,rating:4.9},
    { id: 4,image:'php.jpg',titre: 'Programmation PHP', description: 'Maitrizez Php de bases jusqua projets avancés et quiz profondux',lecons:21,duree:12,participants:850,rating:4.9},
    { id: 5,image:'nextJs.jpg',titre: 'Developpement en NextJs', description: 'Construisez des applications dynamiques avec NextJs et bonnes pratiques.',lecons:24,duree:12,participants:850,rating:4.9},
    { id: 6,image:'git.jpg',titre: 'Git & GitHub Server', description: 'Maitrizez la gestion des versions de projet via git',lecons:24,duree:12,participants:850},
    { id: 7,image:'typescript.jpg',titre: 'Développement TypeScript Complet', description: 'Maitriser TypeScript a partir des cours,quiz et projets complet',lecons:24,duree:12,participants:850,rating:4.9},
    { id: 8,image:'sql.jpg',titre: 'Sql et Mysql SGBD', description: 'Apprenez Mysql SGBD et maitrizez la gestion de base de données via Sql',lecons:24,duree:12,participants:850,rating:4.9},
    { id: 9,image:'nodeJs.jpg',titre: 'Développement Node Js Complet', description: 'Comprendre comment Node Js travaille et maitriser sa logique',lecons:24,duree:12,participants:850,rating:4.9},
    { id: 10,image:'express.jpg',titre: 'Développement Express Complet', description: 'Comprendre comment Express Js travaille et maitriser sa logique',lecons:24,duree:12,participants:850,rating:4.9},
    { id: 11,image:'ruby.jpg',titre: 'Programmation Ruby', description: 'Maitrizez Ruby depuis les bases,jusquaux projets avancés et automatisé',lecons:24,duree:12,participants:850,rating:4.9},
    { id: 12,image:'vueJs.jpg',titre: 'Vue Js et frontend Moderne', description: 'Construisez des applications dynamiques avec VueJs et bonnes pratiques.',lecons:24,duree:12,participants:850,rating:4.9},
];

// Routes
app.get('/cours', (req, res) => {
    res.json(cours);
});

app.post('/cours', (req, res) => {
    const newCours = { id: cours.length + 1, ...req.body };
    cours.push(newCours);
    res.status(201).json(newCours);
});

// Lancer le serveur
app.listen(PORT, () => {
    console.log(`API démarrée sur http://localhost:${PORT}`);
});
app.delete('/cours/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = cours.findIndex(c => c.id === id);
    if (index === -1) return res.status(404).json({ message: 'Cours non trouvé' });
    cours.splice(index, 1);
    res.json({ message: 'Cours supprimé avec succès' });
});