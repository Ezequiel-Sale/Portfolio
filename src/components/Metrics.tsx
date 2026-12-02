type Metric = { value: string; label: string };

/**
 * Cifras de un proyecto. El valor va siempre arriba y alineado entre columnas,
 * aunque las etiquetas ocupen distinta cantidad de líneas.
 * - "row": tres columnas (tarjeta destacada de la Home).
 * - "list": una cifra por fila (columna lateral de la página de detalle).
 */
const Metrics = ({ metrics, variant = "row" }: { metrics: Metric[]; variant?: "row" | "list" }) => {
  if (variant === "list") {
    return (
      <dl className="flex flex-col divide-y divide-line rounded-2xl border border-line px-6">
        {metrics.map((m) => (
          <div key={m.label} className="flex items-baseline justify-between gap-4 py-4">
            <dt className="text-sm text-subtle first-letter:uppercase">{m.label}</dt>
            <dd className="font-display text-2xl font-semibold leading-none">{m.value}</dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className="grid grid-cols-3 items-start gap-4 border-y border-line py-4">
      {metrics.map((m) => (
        <div key={m.label} className="flex flex-col gap-1">
          <dt className="text-[13px] leading-snug text-subtle">{m.label}</dt>
          <dd className="order-first font-display text-xl font-semibold leading-tight md:text-2xl">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default Metrics;
