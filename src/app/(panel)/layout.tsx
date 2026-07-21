import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Torque&Café",
  description: "Sistema de gestión de autos y turnos",
};

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
        <Footer />
      </main>
    </div>
  );
}
