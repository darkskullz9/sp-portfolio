import styles from "./Watch.module.css";

const categories = [
    {
        id: "web",
        title: "Développement web",
        description:
        "Suivi des frameworks, langages, outils et pratiques du développement web.",
    },

    {
        id: "music",
        title: "Production musicale",
        description:
        "Suivi des logiciels MAO, plugins, technologies audio et outils de production musicale.",
    },
];

function Watch() {
    return (
        <main className={styles.watch}>
            <header className={styles.header}>
                <span className={styles.eyebrow}>
                    RECHERCHE ET VEILLE TECHNOLOGIQUE
                </span>

                <h1>Ma veille technologique</h1>

                <p>
                    Je m'intéresse aux évolutions technologiques du
                    développement web et de la production musicale afin
                    de développer mes connaissances et de suivre les
                    innovations de ces deux domaines.
                </p>
            </header>

            <section className={styles.categories}>
                <h2>Mes thématiques</h2>

                <div className={styles.categoryGrid}>
                    {categories.map((category) => (
                        <article
                            key={category.id}
                            className={styles.category}
                        >
                            <h3>{category.title}</h3>

                            <p>{category.description}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className={styles.articles}>
                <div className={styles.sectionHeader}>
                    <h2>Dernières publications</h2>

                    <p>
                        Retrouvez ici les informations et analyses
                        issues de ma veille.
                    </p>
                </div>

                <div className={styles.emptyState}>
                    <h3>Aucune publication pour le moment</h3>

                    <p>
                        Les prochains articles et analyses seront
                        ajoutés ici progressivement.
                    </p>
                </div>
            </section>
        </main>
    );
}

export default Watch;