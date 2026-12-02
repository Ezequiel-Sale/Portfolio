/** @type {import('next').NextConfig} */
const nextConfig = {
  // Las páginas anteriores ahora son secciones de la Home.
  async redirects() {
    return [
      { source: "/services", destination: "/", permanent: true },
      { source: "/resume", destination: "/#experiencia", permanent: true },
      { source: "/contact", destination: "/#contacto", permanent: true },
    ];
  },
};

export default nextConfig;
