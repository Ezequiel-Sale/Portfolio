import { NextResponse } from "next/server";

const GITHUB_USER = "Ezequiel-Sale";
const ONE_DAY = 60 * 60 * 24;

// La ruta se ejecuta en cada pedido, pero la respuesta de GitHub queda en el
// Data Cache de Next por un día (solo se cachean las respuestas 200), así nunca
// agota el límite de la API y un fallo puntual no queda guardado.
export const dynamic = "force-dynamic";

/**
 * Devuelve el total de commits públicos del usuario en GitHub.
 * Usa la búsqueda de commits: un solo pedido, sin token, e incluye
 * commits hechos en repos de otros (por ejemplo, proyectos en equipo).
 */
export async function GET() {
  try {
    const res = await fetch(
      `https://api.github.com/search/commits?q=author:${GITHUB_USER}&per_page=1`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "ezequiel-portfolio",
        },
        next: { revalidate: ONE_DAY },
      },
    );

    if (!res.ok) {
      throw new Error(`GitHub respondió ${res.status}`);
    }

    const data: { total_count?: number } = await res.json();
    if (typeof data.total_count !== "number") {
      throw new Error("Respuesta de GitHub sin total_count");
    }

    return NextResponse.json({ total: data.total_count });
  } catch (error) {
    console.error("Error al obtener commits:", error instanceof Error ? error.message : error);
    // La Home muestra un valor de respaldo cuando esta ruta falla.
    return NextResponse.json({ error: "No se pudieron obtener los commits" }, { status: 502 });
  }
}
