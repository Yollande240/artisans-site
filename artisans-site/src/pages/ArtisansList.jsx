import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getArtisans } from "../services/api";

function ArtisansList() {
    const [artisans, setArtisans] = useState([]);

    useEffect(() => {
        getArtisans().then((data) => {
            setArtisans(data);
        });
    }, []);

    return (
        <div className="artisans-page">
            <h1>Liste des artisans</h1>

            <div className="cards">
                {artisans.map((artisan) => (
                    <div className="card" key={artisan.id}>
                        <h3>
                            <Link to={`/artisan/${artisan.id}`}>{artisan.nom}</Link>
                        </h3>
                        <p>{artisan.specialite}</p>
                        <p>{artisan.ville}</p>
                        <p>⭐ {artisan.note}/5</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ArtisansList;