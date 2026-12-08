import styles from "./Projects.module.css";

const projects = [
    {
        name: "CYBER-AUTH",
        category: "Application web",
        description:
            "Application de gestion des utilisateurs et des accès, avec authentification, gestion des rôles et administration des comptes.",
        technologies: ["PHP", "Symfony", "Twig", "Doctrine", "MySQL"],
    },

    {
        name: "8beat-studio",
        category: "Application audio",
        description:
            "Mini-station de travail audio numérique orientée production musicale, avec sampler, piano roll et mixer.",
        technologies: ["React", "TypeScript", "Vite", "Tone.js"],
    },

    {
        name: "Flutter POS",
        category: "Application de gestion",
        description:
            "Application de caisse et de gestion commerciale développée pour explorer la conception d'un logiciel multiplateforme.",
        technologies: ["Flutter", "Dart"],
    },
    
    {
        name: "SP Portfolio",
        category: "Application web",
        description:
            "Portfolio professionnel présentant mon parcours, mes compétences et mes réalisations, avec une architecture prévue pour intégrer une administration dédiée.",
        technologies: ["React", "TypeScript", "React Router", "CSS Modules"],
    },
];

function Projects() {
    return (
        <main className={styles.projects}>
            <section className={styles.introduction}>
                <p className={styles.eyebrow}>Mes réalisations</p>

                <h1 className={styles.title}>
                    Des projets pour apprendre, expérimenter et construire.
                </h1>

                <p className={styles.lead}>
                    Découvrez une sélection de mes projets personnels et
                    académiques. Chacun représente une occasion de mettre
                    en pratique mes compétences et d'explorer de nouvelles
                    technologies.
                </p>
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHeading}>
                    <h2>Projets sélectionnés</h2>
                    <p>
                        Une sélection de mes travaux en développement web,
                        logiciel et informatique.
                    </p>
                </div>

                <div className={styles.grid}>
                    {projects.map((project) => (
                        <article className={styles.card} key={project.name}>
                            <div className={styles.cardHeader}>
                                <p className={styles.category}>
                                    {project.category}
                                </p>

                                <h3>{project.name}</h3>
                            </div>

                            <p className={styles.description}>
                                {project.description}
                            </p>

                            <div className={styles.technologies}>
                                {project.technologies.map((technology) => (
                                    <span
                                        className={styles.technology}
                                        key={technology}
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}

export default Projects;