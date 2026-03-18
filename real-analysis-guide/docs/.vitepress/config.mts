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

const mathematicalAnalysisItems = [
  { text: "Mapa del bloque", link: "/analisis-matematico/" },
  { text: "Espacios metricos", link: "/analisis-matematico/espacios-metricos" },
  { text: "Bolas abiertas en metricos", link: "/analisis-matematico/bolas-abiertas-metricos" },
  { text: "Conjuntos abiertos en metricos", link: "/analisis-matematico/conjuntos-abiertos-metricos" },
  { text: "Topologia de espacios metricos", link: "/analisis-matematico/topologia-espacios-metricos" },
  { text: "Convergencia en metricos", link: "/analisis-matematico/convergencia-sucesiones-metricas" },
  { text: "Puntos de acumulacion y clausura", link: "/analisis-matematico/puntos-acumulacion-clausura" },
  { text: "Frontera en metricos", link: "/analisis-matematico/frontera-conjuntos-metricos" },
  { text: "Sucesiones de Cauchy en metricos", link: "/analisis-matematico/sucesiones-cauchy-metricos" },
  { text: "Completitud", link: "/analisis-matematico/completitud-espacios-metricos" },
  { text: "Espacios separables", link: "/analisis-matematico/espacios-separables" },
  { text: "Teorema de Baire", link: "/analisis-matematico/teorema-baire" },
  { text: "Teorema de Lindelof", link: "/analisis-matematico/teorema-lindelof" },
  { text: "Espacios normados", link: "/analisis-matematico/espacios-normados" },
  { text: "Sucesiones en normados", link: "/analisis-matematico/sucesiones-espacios-normados" },
  { text: "Convexidad en normados", link: "/analisis-matematico/convexidad-espacios-normados" },
  { text: "Continuidad en metricos", link: "/analisis-matematico/continuidad-epsilon-delta-metricos" },
  { text: "Funciones separadoras", link: "/analisis-matematico/funciones-separadoras-puntos" },
  { text: "Homeomorfismos e isometrias", link: "/analisis-matematico/homeomorfismos-isometrias" },
  { text: "Continuidad uniforme en metricos", link: "/analisis-matematico/continuidad-uniforme-metricos" },
  { text: "Compacidad en metricos", link: "/analisis-matematico/compacidad-espacios-metricos" },
  { text: "Bolzano-Weierstrass en metricos", link: "/analisis-matematico/bolzano-weierstrass-metricos" },
  { text: "Heine-Borel en metricos", link: "/analisis-matematico/heine-borel-metrico" },
  { text: "Borel-Lebesgue completo", link: "/analisis-matematico/borel-lebesgue-completo" }
];

export default defineConfig({
  lang: "es-MX",
  title: "Guia de Analisis",
  description: "Guia rigurosa y guiada de analisis real y analisis matematico para estudio autodidacta.",
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: "Inicio", link: "/" },
      { text: "Metodologia", link: "/metodologia" },
      { text: "Analisis real", link: "/analisis-real/principio-del-supremo" },
      { text: "Analisis matematico", link: "/analisis-matematico/" }
    ],
    sidebar: [
      {
        text: "Guia",
        items: [{ text: "Metodologia", link: "/metodologia" }]
      },
      {
        text: "Analisis real",
        items: realAnalysisItems
      },
      {
        text: "Analisis matematico",
        items: mathematicalAnalysisItems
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
