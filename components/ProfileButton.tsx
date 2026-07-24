"use client"

export default function ProfileButton({ url }: { url: string }) {
  return (
    <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white cursor-pointer hover:bg-blue-700" onClick={() => window.open(url, "_blank")}>
      Ir a perfil de github
    </button>
  );
}