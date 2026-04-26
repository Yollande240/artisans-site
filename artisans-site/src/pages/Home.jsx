import { Link } from "react-router-dom";

function Home() {
    const artisansDuMois = [
        {
            nom: "Boucherie Dumont",
            note: "4.5 ★",
            specialite: "Boucher",
            ville: "Lyon",
        },
        {
            nom: "Au pain chaud",
            note: "4.8 ★",
            specialite: "Boulanger",
            ville: "Montélimar",
        },
        {
            nom: "Chocolaterie Labbé",
            note: "4.9 ★",
            specialite: "Chocolatier",
            ville: "Lyon",
        },
    ];

    return (
        <main>
            <section style={{ marginBottom: "40px" }}>
                <h1>Trouvez le meilleur artisan près de chez vous</h1>
                <p>
                    La région Auvergne-Rhône-Alpes vous aide à trouver facilement un
                    artisan qualifié pour vos travaux et vos besoins du quotidien.
                </p>
            </section>

            <section style={{ marginBottom: "40px" }}>
                <h2>Comment trouver mon artisan ?</h2>
                <ol>
                    <li>Choisir la catégorie d'artisanat dans le menu.</li>
                    <li>Choisir un artisan.</li>
                    <li>Le contacter via le formulaire de contact.</li>
                    <li>Une réponse sera apportée sous 48h.</li>
                </ol>
            </section>

            <section>
                <h2>Les trois artisans du mois</h2>

                {artisansDuMois.map((artisan, index) => (
                    <div key={index} className="card">
                        <h3>
                            <Link to="/artisan">{artisan.nom}</Link>
                        </h3>

                        <p>
                            <strong>Note :</strong> {artisan.note}
                        </p>

                        <p>
                            <strong>Spécialité :</strong> {artisan.specialite}
                        </p>

                        <p>
                            <strong>Ville :</strong> {artisan.ville}
                        </p>
                    </div>
                ))}
            </section>
        </main>
    );
}

export default Home;