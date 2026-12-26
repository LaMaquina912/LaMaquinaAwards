"use client";

import { useState, use } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { CATEGORIAS } from "@/data/ternas";

export default function VotacionCategoriaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();

  const indiceActual = CATEGORIAS.findIndex((c) => c.slug === slug);
  const categoria = CATEGORIAS[indiceActual];

  const [seleccion, setSeleccion] = useState<string | null>(null);
  const [confirmando, setConfirmando] = useState(false);

  if (!categoria) {
    notFound();
  }

  const esVideo = categoria.tipo === "video";
  const siguienteCategoria = CATEGORIAS[indiceActual + 1];
  const esUltima = !siguienteCategoria;
  const progreso = Math.round(((indiceActual + 1) / CATEGORIAS.length) * 100);

  const handleConfirmar = () => {
    if (!seleccion || confirmando) return;
    setConfirmando(true);

    try {
      const votosGuardados = JSON.parse(
        localStorage.getItem("lamaquina_votos_2026") || "{}"
      );
      votosGuardados[categoria.slug] = seleccion;
      localStorage.setItem(
        "lamaquina_votos_2026",
        JSON.stringify(votosGuardados)
      );
    } catch {
      // Si el navegador bloquea localStorage, igual sigue el flujo
    }

    setTimeout(() => {
      if (siguienteCategoria) {
        router.push(`/categorias/${siguienteCategoria.slug}`);
      } else {
        router.push("/categorias?finalizado=1");
      }
    }, 500);
  };

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 pb-28 pt-6 sm:px-8">
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em]">
          <Link href="/categorias" className="text-[#d4af37] hover:underline">
            ← Categorías
          </Link>
          <span className="text-neutral-400">
            {indiceActual + 1} / {CATEGORIAS.length}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-800">
          <div
            className="h-full bg-[#d4af37] transition-all duration-300"
            style={{ width: `${progreso}%` }}
          />
        </div>
      </div>

      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
          {categoria.titulo}
        </h1>
        <p className="mt-1.5 text-sm text-neutral-400">
          {esVideo
            ? "Mirá las jugadas y tocá la barra de abajo para elegir tu favorita."
            : "Tocá tu elegido y confirmá abajo para pasar a la siguiente."}
        </p>
      </div>

      <div
        className={`grid grid-cols-1 gap-4 ${
          esVideo ? "sm:grid-cols-2" : "grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {categoria.nominados.map((nom) => {
          const activo = seleccion === nom.id;
          return (
            <div
              key={nom.id}
              className={`overflow-hidden rounded-2xl border-2 transition ${
                activo
                  ? "border-[#d4af37] bg-[#1a160b]"
                  : "border-neutral-800 bg-[#111111]"
              }`}
            >
              {esVideo && nom.videoUrl ? (
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={nom.videoUrl}
                    title={nom.nombre}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSeleccion(nom.id)}
                  className="block w-full overflow-hidden bg-neutral-900 text-left"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={nom.imagen}
                      alt={nom.nombre}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </button>
              )}

              <button
                type="button"
                onClick={() => setSeleccion(nom.id)}
                className="flex w-full items-center justify-between gap-2 p-3.5 text-left"
              >
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-white sm:text-base">
                    {nom.nombre}
                  </h3>
                  {nom.subtitulo && (
                    <p className="truncate text-xs text-neutral-400">
                      {nom.subtitulo}
                    </p>
                  )}
                </div>
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                    activo
                      ? "border-[#d4af37] bg-[#d4af37] text-black"
                      : "border-neutral-600"
                  }`}
                >
                  {activo && <span className="text-xs font-black">✓</span>}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      <div className="fixed inset-x-0 bottom-0 border-t border-neutral-800 bg-[#0a0a0a]/95 px-4 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-md justify-center">
          <button
            type="button"
            onClick={handleConfirmar}
            disabled={!seleccion || confirmando}
            className="w-full rounded-full bg-[#d4af37] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-[#e5c158] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {confirmando
              ? "Guardando..."
              : esUltima
              ? "Confirmar y finalizar"
              : "Votar y siguiente →"}
          </button>
        </div>
      </div>
    </main>
  );
}