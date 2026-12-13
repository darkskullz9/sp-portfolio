import styles from "./Contact.module.css";

function Contact() {
    return (
        <main className={styles.contact}>
            <header className={styles.header}>
                <p className={styles.eyebrow}>CONTACT</p>
                <h1>Échangeons ensemble.</h1>
                <p className={styles.description}>
                    Une question, une proposition de projet ? Vous pouvez me contacter par email.
                </p>
            </header>

            <div className={styles.content}>
                <section className={styles.information}>
                    <h2>Mes coordonnées</h2>

                    <div className={styles.contactList}>
                        <article className={styles.contactItem}>
                            <h3>Email</h3>
                            <a href="mailto:praucasteven@gmail.com">
                                praucasteven@gmail.com
                            </a>
                        </article>

                        <article className={styles.contactItem}>
                            <h3>GitHub</h3>
                            <a href="https://github.com/darkskullz9" target="_blank" rel="noreferrer">
                                github.com/darkskullz9
                            </a>
                        </article>

                        <article className={styles.contactItem}>
                            <h3>LinkedIn</h3>
                            <a href="https://www.linkedin.com/in/steven-prauca/" target="_blank" rel="noreferrer">
                                linkedin.com/in/steven-prauca
                            </a>
                        </article>
                    </div>
                </section>

                <section className={styles.formSection}>
                    <h2>Envoyer un message</h2>

                    <form className={styles.form}>
                        <div className={styles.field}>
                            <label htmlFor="name">Nom</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Votre nom"
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="email">Adresse email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="email@example.com"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="subject">Sujet</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                placeholder="Objet de votre message"
                                required
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                placeholder="Écrivez votre message ici..."
                                rows={6}
                                required
                            />
                        </div>

                        <button type="button" disabled>
                            Envoi bientôt disponible
                        </button>

                        <p className={styles.formNotice}>
                            Le formulaire sera prochainement disponible.
                            En attendant, vous pouvez me contacter directement
                            par email.
                        </p>
                    </form>
                </section>
            </div>
        </main>
    );
}

export default Contact;