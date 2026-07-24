"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white">
      <h1 className="text-4xl font-bold">Usuario no encontrado</h1>
      <p className="mt-4 text-zinc-400">No se pudo cargar el perfil de GitHub.</p>
      <div className="mt-8 flex gap-4">
        <button onClick={reset} className="rounded-lg bg-zinc-800 px-6 py-3 hover:bg-zinc-700 cursor-pointer">
          Reintentar
        </button>
        <Link href="/" className="rounded-lg bg-blue-600 px-6 py-3 hover:bg-blue-700">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
