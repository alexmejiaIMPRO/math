import { defineConfig } from "vitepress";
import mathjax3 from "markdown-it-mathjax3";

const realAnalysisItems = [
  { text: "Principio del supremo", link: "/analisis-real/principio-del-supremo" },
  { text: "Sucesiones", link: "/analisis-real/sucesiones" },
  { text: "Convergencia de sucesiones", link: "/analisis-real/convergencia-de-sucesiones" },
  { text: "Sucesiones acotadas", link: "/analisis-real/sucesiones-acotadas" },
  { text: "Operaciones con sucesiones", link: "/analisis-real/operaciones-con-sucesiones" },
  { text: "Subsucesiones", link: "/analisis-real/subsucesiones" },
  { text: "Sucesiones de Cauchy", link: "/analisis-real/sucesiones-de-cauchy" },
  { text: "Bolzano-Weierstrass", link: "/analisis-real/bolzano-weierstrass" },
  { text: "Series", link: "/analisis-real/series" },
  { text: "Series geometricas", link: "/analisis-real/series-geometricas" },
  { text: "Criterios: comparacion y condensacion", link: "/analisis-real/criterios-comparacion-condensacion" },
  { text: "Criterios de Cauchy y de la raiz", link: "/analisis-real/criterios-cauchy-raiz" },
  { text: "Topologia de la recta real", link: "/analisis-real/topologia-recta-real" },
  { text: "Compacidad", link: "/analisis-real/compacidad" },
  { text: "Conexidad", link: "/analisis-real/conexidad" },
  { text: "Limites epsilon-delta", link: "/analisis-real/limites-epsilon-delta" },
  { text: "Continuidad", link: "/analisis-real/continuidad" },
  { text: "Continuidad uniforme", link: "/analisis-real/continuidad-uniforme" },
  { text: "Limites laterales", link: "/analisis-real/limites-laterales" },
  { text: "Integral de Riemann", link: "/analisis-real/integral-de-riemann" },
  { text: "Funciones Riemann integrables", link: "/analisis-real/funciones-riemann-integrables" },
  { text: "Integral definida", link: "/analisis-real/integral-definida" },
  { text: "Derivada", link: "/analisis-real/derivada" },
  { text: "Reglas de derivacion", link: "/analisis-real/reglas-de-derivacion" },
  { text: "Regla de la cadena", link: "/analisis-real/regla-de-la-cadena" },
  { text: "Regla de L'Hopital", link: "/analisis-real/regla-de-lhopital" }
];

export default defineConfig({
  lang: "es-MX",
  title: "Guia de Analisis Real",
  description: "Guia rigurosa y guiada de analisis real para estudio autodidacta.",
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: "Inicio", link: "/" },
      { text: "Metodologia", link: "/metodologia" },
      { text: "Analisis real", link: "/analisis-real/principio-del-supremo" }
    ],
    sidebar: [
      {
        text: "Guia",
        items: [{ text: "Metodologia", link: "/metodologia" }]
      },
      {
        text: "Analisis real",
        items: realAnalysisItems
      }
    ],
    outline: {
      level: [2, 3]
    },
    search: {
      provider: "local"
    },
    socialLinks: []
  },
  markdown: {
    config(md) {
      md.use(mathjax3);
    }
  }
});
