"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center bg-cover bg-center relative"
      style={{ backgroundImage: "url('/login-bg.png')" }}
    >
      {/* Logo arriba a la izquierda */}
      <div className="absolute top-6 left-6 text-white text-3xl font-bold drop-shadow-lg tracking-wide">
        Torque&Café
      </div>

      {/* Card de login */}
      <div className="bg-neutral-900/90 p-12 rounded-2xl border border-neutral-700 w-full max-w-xl backdrop-blur-md shadow-xl">
        <h1 className="text-3xl font-bold mb-10 text-yellow-400 text-center">
          Iniciar Sesión
        </h1>

        <form className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <label className="text-sm">Email</label>
            <input
              type="email"
              className="w-full p-3 rounded bg-neutral-800 border border-neutral-700"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="usuario@correo.com"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm">Contraseña</label>
            <input
              type="password"
              className="w-full p-3 rounded bg-neutral-800 border border-neutral-700"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="bg-yellow-500 text-black py-3 rounded-lg hover:bg-yellow-400 font-semibold text-lg mt-4"
          >
            Ingresar
          </button>
        </form>

        {/* Links */}
        <div className="flex justify-between mt-8 text-sm">
          <Link href="/recuperar" className="hover:text-yellow-400">
            Recuperar contraseña
          </Link>
          <Link href="/register" className="hover:text-yellow-400">
            Registrarme
          </Link>
        </div>
      </div>

      {/* Logos abajo a la derecha */}
      <div className="absolute bottom-4 right-4 flex gap-4">
        <Image src="/whatsapp.png" width={40} height={40} alt="WhatsApp" />
        <Image src="/instagram.png" width={40} height={40} alt="Instagram" />
      </div>

      {/* Footer */}
      <p className="absolute bottom-4 text-neutral-400 text-sm text-center w-full">
        Diego Javier Levy 2026. El taller es ficticio. Este sitio es de práctica.
      </p>
    </div>
  );
}