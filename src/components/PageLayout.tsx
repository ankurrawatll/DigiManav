import { Navbar } from "./Navbar";

export function PageLayout({ children, hideNavbar = false }: { children: React.ReactNode, hideNavbar?: boolean }) {
    return (
        <div className="min-h-screen flex flex-col pt-20">
            {!hideNavbar && <Navbar />}
            <main className="flex-1 flex flex-col relative z-10 w-full max-w-7xl mx-auto p-4 md:p-8">
                {children}
            </main>
        </div>
    );
}
