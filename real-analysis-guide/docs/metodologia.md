---
title: Metodologia de la guia
description: Convenciones editoriales y criterio de calidad matematica para toda la serie.
---

# Metodologia de la guia

Esta guia sigue un criterio fijo para evitar errores de notacion, de redaccion y de contenido matematico.

## Convenciones de escritura

- La matematica inline se escribe con `$...$`.
- La matematica en bloque se escribe con `$$...$$`.
- Los backticks se reservan para comandos, rutas y nombres de archivos.
- Cada simbolo nuevo se introduce primero en lenguaje natural.

## Convenciones de contenido

La guia usa dos plantillas segun la naturaleza del tema.

### Temas operativos

Se usan cuando el tema requiere practica tecnica directa, calculo o manipulacion sistematica. Deben incluir:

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

### Temas teoricos

Se usan cuando el tema es primordialmente estructural o demostrativo. Deben incluir:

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

Los temas teoricos no llevan lista de ejercicios. En su lugar deben incluir suficientes ejemplos trabajados.

## Criterio de calidad

Un tema no se considera cerrado hasta que:

- todas las formulas renderizan bien en web;
- no hay LaTeX metido en backticks;
- las demostraciones son logicamente correctas;
- si el tema es operativo, los ejercicios y soluciones son consistentes entre si;
- si el tema es teorico, hay ejemplos suficientes y matematicamente correctos;
- no queda texto placeholder.
