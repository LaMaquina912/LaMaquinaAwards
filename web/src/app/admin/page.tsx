
"use client";

import { useState } from "react";

const sections = [
  { id: "inicio", name: "INICIO", description: "Resumen general del proyecto", icon: "⌂" },
  { id: "categorias", name: "CATEGORÍAS", description: "Crear, editar y ordenar premios", icon: "◇" },
  { id: "nominados", name: "NOMINADOS", description: "Jugadores, fotografías y videos", icon: "♙" },
  { id: "votaciones", name: "VOTACIONES", description: "Controlar la participación", icon: "✓" },
  { id: "estadisticas", name: "ESTADÍSTICAS", description: "Consultar resultados privados", icon: "▥" },
  { id: "ganadores", name: "GANADORES", description: "Placas y revelación de premios", icon: "★" },
];

export default function AdminPage() {
  const [active, setActive] = useState("inicio");

  const current = sections.find((section) => section.id === active)!;

  return (
    <main className="min-h-screen bg-[#0D0D0D] text-[#F5F1E8] md:flex">
      <aside className="border-b border-[#C9A65B]/20 bg-[#111111] p-6 md:min-h-screen md:w-72 md:border-b-0 md:border-r">
        <a href="/" className="text-2xl font-bold tracking-[0.3em] text-[#C9A65B]">
          LMA
        </a>
        <p className="mt-2 text-[10px] tracking-[0.25em] text-white/40">
          LA MAQUINA AWARDS · 2026
        </p>

        <div className="mt-10">
          <p className="mb-4 text-[10px] tracking-[0.25em] text-white/35">
            ADMINISTRACIÓN
          </p>

          <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActive(section.id)}
                className={`flex items-center gap-3 border p-3 text-left transition ${
                  active === section.id
                    ? "border-[#C9A65B]/50 bg-[#C9A65B]/10 text-[#E8C66D]"
                    : "border-white/5 text-white/55 hover:border-white/20 hover:text-white"
                }`}
              >
                <span className="text-lg">{section.icon}</span>
                <span className="text-[10px] font-bold tracking-[0.15em]">
                  {section.name}
                </span>
              </button>
            ))}
          </nav>
        </div>

        <a
          href="/"
          className="mt-10 block text-xs tracking-widest text-white/40 hover:text-[#C9A65B]"
        >
          ← VOLVER A LA WEB
        </a>
      </aside>

      <section className="flex-1 p-6 md:p-12">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C9A65B]/20 pb-6">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#C9A65B]">
              PANEL DE CONTROL
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-wide md:text-3xl">
              {current.name}
            </h1>
          </div>
          <span className="border border-[#C9A65B]/30 px-4 py-2 text-[10px] tracking-widest text-[#C9A65B]">
            EDICIÓN 2026
          </span>
        </header>

        {active === "inicio" ? (
          <>
            <div className="mt-10">
              <h2 className="text-xl font-semibold">Bienvenido al panel LMA</h2>
              <p className="mt-2 text-sm text-white/45">
                Desde acá vas a poder administrar toda la experiencia de LaMaquinaAwards.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {sections.slice(1).map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActive(section.id)}
                  className="border border-white/10 bg-[#141414] p-6 text-left transition hover:border-[#C9A65B]/50"
                >
                  <span className="text-2xl text-[#C9A65B]">{section.icon}</span>
                  <h3 className="mt-5 text-sm font-bold tracking-widest">
                    {section.name}
                  </h3>
                  <p className="mt-2 text-xs text-white/40">
                    {section.description}
                  </p>
                  <p className="mt-6 text-[10px] tracking-widest text-[#C9A65B]">
                    INGRESAR →
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-10 border border-[#C9A65B]/20 bg-[#141414] p-6">
              <p className="text-xs font-bold tracking-widest text-[#C9A65B]">
                ESTADO DEL PROYECTO
              </p>
              <p className="mt-3 text-sm text-white/60">
                Panel visual en construcción. Todavía no hay categorías, votos ni resultados conectados a una base de datos.
              </p>
            </div>
          </>
        ) : (
          <div className="mt-10 border border-[#C9A65B]/20 bg-[#141414] p-8">
            <p className="text-3xl text-[#C9A65B]">{current.icon}</p>
            <h2 className="mt-5 text-xl font-semibold">{current.name}</h2>
            <p className="mt-3 text-sm text-white/45">{current.description}</p>
            <p className="mt-6 text-xs tracking-widest text-[#C9A65B]">
              ESTA SECCIÓN SE CONSTRUIRÁ EN LOS PRÓXIMOS PASOS.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
