import { Navbar } from "./Navbar";

export function PageLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#020617] text-white relative overflow-hidden selection:bg-brand-cyan selection:text-black">
            {/* Elite Tech Background */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
            
            {/* Atmospheric Lighting */}
            <div className="absolute top-0 left-0 w-full h-[50vh] bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,229,255,0.1)_0%,transparent_70%)] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-full h-[50vh] bg-[radial-gradient(ellipse_at_80%_100%,rgba(41,121,255,0.08)_0%,transparent_70%)] pointer-events-none" />
            
            <Navbar />
            <main className="pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
                {children}
            </main>
            
            {/* Footer indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-20 pointer-events-none">
                <div className="w-1 h-1 rounded-full bg-white" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">DigiManav Core v1.0</span>
                <div className="w-1 h-1 rounded-full bg-white" />
            </div>
        </div>
    );
}
