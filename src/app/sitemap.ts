import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://jctinajas.com';
  const rutas = [
    '',
    '/proyectos',
    '/noticias',
    '/avisos-de-compra',
    '/transparencia',
    '/consulta-ciudadana',
    '/contacto',
  ];

  return rutas.map((ruta) => ({
    url: `${base}${ruta}`,
    lastModified: new Date(),
  }));
}
