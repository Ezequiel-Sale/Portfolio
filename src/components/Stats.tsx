"use client";
import { useEffect, useState } from "react";
import CountUp from "react-countup";
import { useReducedMotion } from "framer-motion";

// Valor de respaldo si la API de GitHub no responde (total al 02/12/2026).
const FALLBACK_COMMITS = 499;

const Stats = () => {
  const [commits, setCommits] = useState(FALLBACK_COMMITS);
  const reduce = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/commits", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { total?: number }) => {
        if (typeof data.total === "number" && data.total > 0) setCommits(data.total);
      })
      .catch(() => {
        /* se mantiene el valor de respaldo */
      });
    return () => controller.abort();
  }, []);

  const yearsOfExperience = new Date().getFullYear() - 2021;

  const stats = [
    { end: yearsOfExperience, label: "años programando" },
    { end: 5000, label: "usuarios en producción" },
    { end: 20, label: "tecnologías" },
    { end: commits, label: "commits en GitHub" },
  ];

  return (
    <section aria-label="En números" className="border-y border-line">
      <dl className="container grid grid-cols-2 md:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col-reverse gap-1 px-6 py-8 ${
              i % 2 === 1 ? "border-l border-line" : "md:border-l md:border-line"
            } ${i === 0 ? "!border-l-0 pl-0" : ""} ${i === 2 ? "pl-0 md:pl-6" : ""} ${i < 2 ? "border-b border-line md:border-b-0" : ""}`}
          >
            <dt className="text-sm text-subtle">{stat.label}</dt>
            <dd className="font-display text-[36px] font-semibold leading-none tracking-[-0.02em] tabular-nums md:text-[44px]">
              {/* El lector de pantalla recibe el valor final, no la animación. */}
              <span className="sr-only">{stat.end.toLocaleString("es-AR")}+</span>
              <span aria-hidden="true">
                <CountUp
                  end={stat.end}
                  duration={reduce ? 0 : 2.5}
                  separator="."
                  suffix="+"
                  enableScrollSpy
                  scrollSpyOnce
                  preserveValue
                />
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Stats;
