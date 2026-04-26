import { Link } from "react-router-dom";

function Services() {
    return (
        <main>
            <h1>Services</h1>

            <div className="card">
                <h2>
                    <Link to="/artisan/4">Le monde des fleurs</Link>
                </h2>

                <p>
                    <strong>Spécialité :</strong> Fleuriste
                </p>

                <p>
                    <strong>Ville :</strong> Annonay
                </p>

                <p>
                    <strong>Note :</strong> 4.6 ⭐
                </p>
            </div>
        </main>
    );
}

export default Services;