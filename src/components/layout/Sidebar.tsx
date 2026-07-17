import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-neutral-900 p-6 border-r border-neutral-700 flex flex-col">
      {/* Logo / título */}
      <h2 className="text-2xl font-bold mb-8 text-yellow-400">
        Torque&Café
      </h2>

      {/* Navegación */}
      <nav className="flex flex-col gap-4 text-lg">
        <Link href="/dashboard" className="hover:text-yellow-400">
          Dashboard
        </Link>

        <Link href="/autos" className="hover:text-yellow-400">
          Mis Autos
        </Link>

        <Link href="/turnos" className="hover:text-yellow-400">
          Turnos Reservados
        </Link>

        <Link href="/perfil" className="hover:text-yellow-400">
          Perfil
        </Link>

        <Link href="/login" className="text-red-400 hover:text-red-500 mt-8">
          Cerrar Sesión
        </Link>
      </nav>
    </aside>
  );
}