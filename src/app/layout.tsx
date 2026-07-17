import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Torque&Café",
  description: "Sistema de gestión de autos y turnos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="flex min-h-screen bg-black text-white">
        {/* Sidebar */}
        <Sidebar />

        {/* Contenido principal */}
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}