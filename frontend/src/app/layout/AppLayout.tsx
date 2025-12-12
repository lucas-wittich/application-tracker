import { Outlet, Link } from "react-router-dom";

export function AppLayout() {
    return (
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
            <header style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
                <h1 style={{ margin: 0, fontSize: 20 }}>Application Tracker</h1>
                <nav style={{ display: "flex", gap: 10 }}>
                    <Link to="/">Applications</Link>
                </nav>
            </header>

            <main style={{ marginTop: 16 }}>
                <Outlet />
            </main>
        </div>
    );
}
