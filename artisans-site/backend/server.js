const express = require("express");
const app = express();
const PORT = 3001;

app.use(express.json());

const artisans = [
    {
        id: 1,
        nom: "Boucherie Dumont",
        specialite: "Boucher",
        note: 4.5,
        ville: "Lyon",
        categorie: "alimentation",
        apropos: "Artisan spécialisé dans la boucherie traditionnelle.",
        email: "boucherie.dumont@gmail.com",
        site: "boucherie-dumont.fr"
    },
    {
        id: 2,
        nom: "Mont Blanc Electricité",
        specialite: "Electricien",
        note: 4.5,
        ville: "Chamonix",
        categorie: "batiment",
        apropos: "Artisan spécialisé dans les travaux électriques.",
        email: "contact@mont-blanc-electricite.com",
        site: "mont-blanc-electricite.com"
    },
    {
        id: 3,
        nom: "Boutot & fils",
        specialite: "Menuisier",
        note: 4.7,
        ville: "Bourg-en-Bresse",
        categorie: "fabrication",
        apropos: "Artisan spécialisé dans la menuiserie.",
        email: "boutot-menuiserie@gmail.com",
        site: "boutot-menuiserie.fr"
    }
];

app.get("/", (req, res) => {
    res.send("API Artisans fonctionne");
});

app.get("/artisans", (req, res) => {
    res.json(artisans);
});

app.get("/artisans/categorie/:categorie", (req, res) => {
    const cat = req.params.categorie.trim().toLowerCase();

    const resultats = artisans.filter(
        (a) => a.categorie.trim().toLowerCase() === cat
    );

    res.json(resultats);
});


app.get("/artisans/:id", (req, res) => {
    const artisan = artisans.find(
        (a) => a.id === Number(req.params.id)
    );

    if (!artisan) {
        return res.status(404).json({
            message: "Artisan non trouvé"
        });
    }

    res.json(artisan);
});

app.listen(PORT, () => {
    console.log("Nombre artisans :", artisans.length);
    console.log(`API lancée sur http://localhost:${PORT}`);
});