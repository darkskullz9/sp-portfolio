import { createBrowserRouter } from "react-router";

import AdminLayout from "../layouts/AdminLayout/AdminLayout";
import PublicLayout from "../layouts/PublicLayout/PublicLayout";
import PagePlaceholder from "../components/common/PagePlaceholder";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Skills from "../pages/Skills/Skills";
import Projects from "../pages/Projects/Projects";
import NotFound from "../pages/NotFound/NotFound";
import Experiences from "../pages/Experiences/Experiences";
import Watch from "../pages/Watch/Watch";
import Contact from "../pages/Contact/Contact";

const router = createBrowserRouter([
    {
        element: <PublicLayout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },

            {
                path: "/about",
                element: <About />,
            },

            {
                path: "/skills",
                element: <Skills />,
            },

            {
                path: "/projects",
                element: <Projects />,
            },

            {
                path: "/experiences",
                element: <Experiences />
            },

            {
                path: "/watch",
                element: <Watch />
            },

            {
                path: "/contact",
                element: <Contact />
            },
        ],
    },

    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            {
                index: true,
                element: (
                    <PagePlaceholder
                        title="Dashboard"
                        description="Espace d'administration du portfolio."
                    />
                ),
            },
        ],
    },

    {
        path: "*",
        element: <NotFound />,
    },
]);

export default router;