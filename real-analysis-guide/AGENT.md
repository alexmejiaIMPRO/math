# AGENT.md

## Objetivo del proyecto

Construir una guia web de **Analisis Real** en espanol tecnico claro, con rigor formal guiado, publicada con `VitePress` y servida en Docker.

La meta inmediata no es abrir nuevos bloques de matematicas, sino **cerrar por completo Analisis Real**. Solo despues de eso se pasa a `Analisis Matematico` u otros bloques que el usuario indique.

## Estado actual

### Ya implementado

- Sitio `VitePress` funcional en `docs/`.
- Publicacion en Docker con `Dockerfile`, `nginx.conf` y `compose.yaml`.
- Soporte de matematicas con `markdown-it-mathjax3`.
- Regla automatica para detectar LaTeX mal metido en backticks:
  - `npm run docs:check-math`
- Navegacion web y sidebar para todo el bloque de Analisis Real.
- Pagina de metodologia publicada en `docs/metodologia.md`.
- Tema completo:
  - `docs/analisis-real/principio-del-supremo.md`
- Tema completo:
  - `docs/analisis-real/sucesiones.md`

### Publicacion actual

- Contenedor: `guia-analisis-real`
- Puerto: `31416`
- El sitio debe servir la version mas reciente reconstruyendo la imagen y relanzando el contenedor cuando haya cambios.

## Regla editorial obligatoria

### Escritura matematica

- Usar `$...$` para matematica inline.
- Usar `$$...$$` para matematicas en bloque.
- No usar backticks para formulas.
- Reservar backticks para comandos, nombres de archivos y rutas.

### Dos tipos de temas

#### 1. Temas operativos

Llevan:

1. motivacion e intuicion;
2. prerrequisitos;
3. definiciones formales;
4. interpretacion en lenguaje natural;
5. ejemplos basicos;
6. ejemplos finos y contraejemplos;
7. proposiciones y teoremas;
8. demostraciones completas;
9. errores comunes;
10. resumen operativo;
11. 15 ejercicios;
12. soluciones completas.

#### 2. Temas teoricos

Llevan:

1. motivacion e intuicion;
2. prerrequisitos;
3. definiciones formales;
4. interpretacion en lenguaje natural;
5. ejemplos basicos;
6. ejemplos finos y contraejemplos;
7. teoremas y demostraciones;
8. errores comunes;
9. resumen conceptual;
10. ejemplos guiados finales.

Los temas teoricos **no** llevan ejercicios. Deben incluir suficientes ejemplos trabajados.

## Clasificacion fija de temas

### Temas operativos

- Principio del supremo
- Sucesiones
- Convergencia de sucesiones
- Sucesiones acotadas
- Operaciones con sucesiones
- Subsucesiones
- Sucesiones de Cauchy
- Series
- Series geometricas
- Criterios de comparacion y condensacion
- Criterios de Cauchy y de la raiz
- Limites epsilon-delta
- Continuidad
- Continuidad uniforme
- Limites laterales
- Integral definida
- Derivada
- Reglas de derivacion
- Regla de la cadena
- Regla de L'Hopital

### Temas teoricos

- Bolzano-Weierstrass
- Topologia de la recta real
- Compacidad
- Conexidad
- Integral de Riemann
- Funciones Riemann integrables

## Secuencia de trabajo restante

Trabajar **tema por tema** y no avanzar al siguiente sin cerrar el actual.

Orden pendiente:

1. Convergencia de sucesiones
2. Sucesiones acotadas
3. Operaciones con sucesiones
4. Subsucesiones
5. Sucesiones de Cauchy
6. Bolzano-Weierstrass
7. Series
8. Series geometricas
9. Criterios de comparacion y condensacion
10. Criterios de Cauchy y de la raiz
11. Topologia de la recta real
12. Compacidad
13. Conexidad
14. Limites epsilon-delta
15. Continuidad
16. Continuidad uniforme
17. Limites laterales
18. Integral de Riemann
19. Funciones Riemann integrables
20. Integral definida
21. Derivada
22. Reglas de derivacion
23. Regla de la cadena
24. Regla de L'Hopital

## Criterio de cierre por tema

Un tema solo se considera terminado si cumple todo esto:

- no queda texto placeholder;
- todas las formulas renderizan bien;
- `npm run docs:check-math` pasa;
- las definiciones son consistentes;
- las demostraciones son logicamente correctas;
- los ejemplos y contraejemplos son correctos;
- si es operativo, tiene exactamente 15 ejercicios y soluciones completas;
- si es teorico, tiene suficientes ejemplos trabajados y no incluye seccion de ejercicios.

## Archivos clave

- `docs/.vitepress/config.mts`
- `docs/index.md`
- `docs/metodologia.md`
- `docs/analisis-real/*.md`
- `scripts/check-math-delimiters.sh`
- `Dockerfile`
- `compose.yaml`

## Comandos utiles

### Validacion

```bash
npm run docs:check-math
```

### Build local del sitio

```bash
npm run docs:build
```

### Reconstruir imagen Docker

```bash
docker build -t guia-analisis-real .
```

### Reemplazar contenedor en 31416

```bash
docker rm -f guia-analisis-real || true
docker run -d --name guia-analisis-real -p 31416:80 guia-analisis-real
```

## Restricciones importantes

- No empezar `Analisis Matematico` antes de terminar Analisis Real.
- No meter formulas en backticks.
- No dejar temas a medio escribir si se anuncian como completos.
- No cambiar el rigor a un estilo superficial o de resumen.
- No quitar contenido correcto ya validado salvo para corregir errores reales o unificar metodologia.

## Proxima accion recomendada

Continuar con:

- `docs/analisis-real/convergencia-de-sucesiones.md`

y dejarlo completo con el mismo nivel de detalle que `principio-del-supremo.md` y `sucesiones.md`.
