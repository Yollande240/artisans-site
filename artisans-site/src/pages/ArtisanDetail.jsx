function ArtisanDetail() {
    return (
        <main>
            <h1>Boucherie Dumont</h1>

            <img
                src="https://via.placeholder.com/400x250"
                alt="Boucherie Dumont"
                style={{ width: "100%", maxWidth: "400px", borderRadius: "12px", marginBottom: "20px" }}
            />

            <p><strong>Note :</strong> 4.5 ★</p>
            <p><strong>Spécialité :</strong> Boucher</p>
            <p><strong>Ville :</strong> Lyon</p>

            <h2>À propos</h2>
            <p>
                Artisan spécialisé dans la boucherie traditionnelle, proposant des produits
                de qualité et un service de proximité.
            </p>

            <p><strong>Site web :</strong> boucherie-dumont.fr</p>

            <h2>Contacter cet artisan</h2>

            <form className="contact-form">
                <input type="text" placeholder="Votre nom" />
                <input type="email" placeholder="Votre email" />
                <input type="text" placeholder="Objet" />
                <textarea placeholder="Votre message" rows="5"></textarea>
                <button type="submit">Envoyer</button>
            </form>
        </main>
    );
}

export default ArtisanDetail;
