# 🏗️ Master de TypeScript para Ingenieros (Syllabus)
## Módulo 1: Fundamentos de Arquitectura y Sistema de Tipos
- **Filosofía**: Del tipado nominal (Java/C++) al tipado estructural.
- **Configuración Profesional**: `tsconfig.json` para entornos de producción.
- **Primitivos y Tipos Especiales**: `any`, `unknown`, `never` y `void`.
- **Inferencia de tipos**: Cuándo dejar que TS trabaje por ti y cuándo ser explícito.

## Módulo 2: Modelado de Datos Avanzado
- **Uniones e Intersecciones**: Componiendo tipos como piezas de LEGO.
- **Type Aliases vs Interfaces**: Cuándo usar cada uno (reglas de oro de arquitectura).
- **Tipos Literales y Enums**: Por qué podrías querer evitar los `enums` de TS.
- **Control Flow Analysis**: Type guards y Type predicates.

## Módulo 3: Programación Orientada a Objetos (OOP) en el Ecosistema TS
- **Clases Modernas**: Modificadores de acceso (`private` vs `#`), constructores breves.
- **Clases Abstractas e Interfaces de Contrato**.
- **Inyección de Dependencias**: Patrones en Node.js y Frontend.

## Módulo 4: El Poder de los Genéricos
- **Restricciones (Constraints)**: Limitando la genericidad con `extends`.
- **Utility Types**: `Partial`, `Readonly`, `Pick`, `Omit` y cómo crearlos desde cero.
- **Generic Functions y Classes**: Abstracciones reutilizables.

## Módulo 5: Tipado de Funciones y Lógica Avanzada
- **Sobrecarga de Funciones**: Diferencias con la sobrecarga en C++/Java.
- **Funciones Asíncronas**: Tipado de Promesas y manejo de errores con `Result` patterns.
- **Decoradores y Metaprogramación**: Preparándonos para frameworks como NestJS o Angular.

## Módulo 6: Type-Level Programming (Nivel Experto)
- **Conditional Types**: Lógica `if-else` dentro del sistema de tipos.
- **Mapped Types**: Transformación dinámica de interfaces.
- **Template Literal Types**: Manipulación de strings a nivel de tipo.
- **Operador `infer`**: Extrayendo tipos de estructuras complejas.

## Módulo 7: Integración, Testing y Ecosistema
- **Módulos y Namespaces**: ESM vs CommonJS.
- **Testing**: Tipado de tests con Vitest/Jest.
- **Zod/Valibot**: Validación de esquemas en runtime (Single source of truth).
- **Estrategias de Migración**: De JS Legacy a TS Estricto.

## Módulo 8: Despliegue, Rendimiento y Mejores Prácticas
- **Build Pipeline**: SWC, esbuild y el rol de `tsc`.
- **Publicación de Librerías**: Generación de archivos `.d.ts`.
- **Antipatrones**: El abuso de `as` (Type Assertions) y cómo evitarlo.

## 🚀 Proyectos Incluidos
- **Intermedio**: Un CLI Tool con validación de tipos y persistencia local.
- **Final**: Desarrollo de un **Framework de API REST minimalista** o una **Librería de Gestión de Estado** con soporte completo para inferencia de tipos y validación en tiempo de ejecución.