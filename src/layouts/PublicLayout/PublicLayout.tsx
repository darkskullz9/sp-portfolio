import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import styles from "./PublicLayout.module.css";

function PublicLayout() {
    const location = useLocation();

    const [menuState, setMenuState] = useState({
        pathname: location.pathname,
        isOpen: false,
    });

    // Le menu est considéré comme fermé si la route change.
    const isMenuOpen =
        menuState.pathname === location.pathname && menuState.isOpen;

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setMenuState({
                    pathname: location.pathname,
                    isOpen: false,
                });
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [location.pathname]);

    function toggleMenu() {
        setMenuState({
            pathname: location.pathname,
            isOpen: !isMenuOpen,
        });
    }

    function closeMenu() {
        setMenuState({
            pathname: location.pathname,
            isOpen: false,
        });
    }

    return (
        <>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <button
                        type="button"
                        className={styles.menuButton}
                        onClick={toggleMenu}
                        aria-label={
                            isMenuOpen
                                ? "Fermer le menu"
                                : "Ouvrir le menu"
                        }
                        aria-expanded={isMenuOpen}
                        aria-controls="public-navigation"
                    >
                        {isMenuOpen ? (
                            <X size={24} />
                        ) : (
                            <Menu size={24} />
                        )}
                    </button>

                    <nav
                        id="public-navigation"
                        className={`${styles.nav} ${
                            isMenuOpen ? styles.navOpen : ""
                        }`}
                        aria-label="Navigation principale"
                    >
                        <Link className={styles.navLink} to="/" onClick={closeMenu}>
                            Accueil
                        </Link>

                        <Link className={styles.navLink} to="/about" onClick={closeMenu}>
                            À propos
                        </Link>

                        <Link className={styles.navLink} to="/skills" onClick={closeMenu}>
                            Compétences
                        </Link>

                        <Link className={styles.navLink} to="/projects" onClick={closeMenu}>
                            Projets
                        </Link>

                        <Link className={styles.navLink} to="/experiences" onClick={closeMenu}>
                            Expériences
                        </Link>

                        <Link className={styles.navLink} to="/watch" onClick={closeMenu}>
                            Veille
                        </Link>

                        <Link className={styles.navLink} to="/contact" onClick={closeMenu}>
                            Contact
                        </Link>
                    </nav>
                </div>
            </header>

            <Outlet />
        </>
    );
}

export default PublicLayout;