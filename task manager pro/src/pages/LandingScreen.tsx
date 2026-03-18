import { Outlet } from "react-router-dom";

export const LandingScreen = () => {

    return (
        <section>
            <header>
                <h1>Task Manager Pro</h1>
            </header>
            <main>
                <Outlet />
            </main>
            <footer>
                All rights reserved. &copy 2026
            </footer>
        </section>
    )
}