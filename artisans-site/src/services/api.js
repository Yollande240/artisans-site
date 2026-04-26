const API_URL = "http://localhost:3001";

export async function getArtisans() {
    const response = await fetch(`${API_URL}/artisans`);
    return response.json();
}

export async function getArtisanById(id) {
    const response = await fetch(`${API_URL}/artisans/${id}`);
    return response.json();
}

export async function getArtisansByCategorie(categorie) {
    const response = await fetch(`${API_URL}/artisans/categorie/${categorie}`);
    return response.json();
}