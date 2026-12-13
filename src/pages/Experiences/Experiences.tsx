import styles from "./Experiences.module.css";

const experiences = [
    {
        id: 1,
        title: "Développement d'une application de caisse",
        company: "Lycée — Filière Commerce",
        type: "Stage de première année",
        duration: "6 semaines",
        role: "Concepteur et développeur",
        description:
            "Conception et développement d'une application de caisse et de gestion commerciale destinée à répondre aux besoins pédagogiques de la filière Commerce.",

        missions: [
            "Concevoir et développer une application desktop avec Flutter et Dart.",
            "Mettre en place un catalogue de produits et un système de gestion des stocks.",
            "Développer la génération et la recherche de codes-barres.",
            "Implémenter un panier et un processus d'encaissement simulé.",
            "Enregistrer les ventes et assurer le suivi des recettes journalières.",
            "Générer et imprimer des documents PDF.",
            "Mettre en place une base de données locale SQLite."
        ],

        technologies: [
            "Flutter",
            "Dart",
            "SQLite",
            "Git"
        ]
    }
];

function Experiences() {
    return (
        <main className={styles.experiences}>
            <header className={styles.header}>
                <span className={styles.eyebrow}>
                    PARCOURS PROFESSIONNEL
                </span>

                <h1>Mes expériences</h1>

                <p>
                    Les expériences qui m'ont permis de développer
                    mes compétences techniques et professionnelles.
                </p>
            </header>

            <section className={styles.timeline}>
                {experiences.map((experience) => (
                    <article
                        key={experience.id}
                        className={styles.experience}
                    >
                        <div className={styles.experienceHeader}>
                            <div>
                                <span className={styles.type}>
                                    {experience.type}
                                </span>

                                <h2>{experience.title}</h2>

                                <p className={styles.company}>
                                    {experience.company}
                                </p>
                            </div>

                            <span className={styles.duration}>
                                {experience.duration}
                            </span>
                        </div>

                        <div className={styles.content}>
                            <h3>Présentation</h3>

                            <p>{experience.description}</p>

                            <h3>Rôle</h3>

                            <p>{experience.role}</p>

                            <h3>Missions réalisées</h3>

                            <ul>
                                {experience.missions.map((mission) => (
                                    <li key={mission}>{mission}</li>
                                ))}
                            </ul>

                            <h3>Environnement technique</h3>

                            <div className={styles.technologies}>
                                {experience.technologies.map((technology) => (
                                    <span key={technology}>
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}
            </section>
        </main>
    );
}

export default Experiences;
