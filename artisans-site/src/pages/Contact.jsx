function Contact() {
    return (
        <main style={{ padding: "30px" }}>
            <h1>Contact</h1>

            <form>
                <input type="text" placeholder="Votre nom" />
                <br /><br />

                <input type="email" placeholder="Votre email" />
                <br /><br />

                <input type="text" placeholder="Objet" />
                <br /><br />

                <textarea placeholder="Votre message"></textarea>
                <br /><br />

                <button type="submit">Envoyer</button>
            </form>
        </main>
    );
}

export default Contact;