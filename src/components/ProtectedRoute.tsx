import { useEffect, useState } from "react";
import Sidebar from "./admin/ui/Sidebar";
import Header from "./admin/ui/Header";

type ProtectedRouteProps = {
    title?: string;
    children: React.ReactNode;
};

export default function ProtectedRoute({ title = "Admin", children }: ProtectedRouteProps) {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

    useEffect(() => {
        let token: string | null = null;
        try {
            token = localStorage.getItem("token");
        } catch {
            // Blocked storage cannot provide an admin session.
        }

        if (!token) {
            window.location.replace("/auth/sign-in");
            return;
        }

        // Opcional: validar contra la API si tienes un endpoint de usuario/verificación
        // Si solo usas localStorage, descomenta setIsAuthenticated(true) y comenta el fetch:
        setIsAuthenticated(true);
    }, []);

    // Mientras no esté autenticado, no renderiza ni el Sidebar ni las rutas internas
    if (!isAuthenticated) {
        return (
            <div role="status" aria-label="Cargando" className="fixed inset-0 flex items-center justify-center bg-[var(--background-color)]">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-teal-500 border-t-transparent"></div>
            </div>
        );
    }

    return (
        <>
            <Header title={title} />

            <button
                id="burgerBtn"
                className="lg:hidden fixed top-4 right-4 z-50 bg-[var(--background-color)] text-[var(--text-color)] p-2 rounded shadow"
                onClick={() => document.getElementById("mobileSidebar")?.classList.toggle("-translate-x-full")}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>

            <div
                id="mobileSidebar"
                className="lg:hidden fixed top-16 left-0 w-72 h-[calc(100vh-4rem)] bg-[var(--background-color)] shadow-lg z-40 transform -translate-x-full transition-transform duration-300 overflow-hidden"
            >
                <div className="h-full">
                    <Sidebar />
                </div>
            </div>

            <div className="flex h-[calc(100vh-4rem)]">
                <aside className="fixed top-16 left-0 h-[calc(100vh-4rem)] bg-[var(--background-color)] shadow-lg z-40 lg:w-72 w-full lg:block hidden">
                    <Sidebar />
                </aside>

                <main className="scroll-verde lg:ml-72 flex-1 overflow-y-auto p-6 bg-[var(--background-color)] text-[var(--text-color)]">
                    {children}
                </main>
            </div>
        </>
    );
}
