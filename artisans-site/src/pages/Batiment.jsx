import { Link } from "react-router-dom";

function Batiment() {
    return (
        <main>
            <h1>Bâtiment</h1>

            <div className="card">
                <h2>
                    <Link to="/artisan/2">Mont Blanc Electricité</Link>
                </h2>

                <p>
                    <strong>Spécialité :</strong> Electricien
                </p>

                <p>
                    <strong>Ville :</strong> Chamonix
                </p>

                <p>
                    <strong>Note :</strong> 4.5 ⭐
                </p>
            </div>
        </main>
    );
}

export default Batiment;
