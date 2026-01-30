# Módulo 1: Fundamentos de Arquitectura y Sistema de Tipos

## Objetivos de aprendizaje
- Comprender la diferencia crítica entre **Tipado Nominal** (Java/C++) y **Tipado Estructural** (TS).
- Dominar la configuración profesional de un proyecto mediante `tsconfig.json`.
- Diferenciar el uso de tipos especiales: `any`, `unknown`, `never` y `void`.
- Implementar un entorno de desarrollo moderno y eficiente.

### 1.1. **La Gran Diferencia: Tipado Estructural**

En Java o C++, si tienes dos clases con los mismos atributos pero nombres distintos, no son intercambiables (Tipado Nominal). En TypeScript, lo que importa es la "forma" (shape).

> Concepto Arquitectónico: Si camina como pato y grazna como pato, para TypeScript es un pato.

```Typescript
// En Java esto fallaría si el método espera 'User'
interface User {
    id: number;
    name: string;
}

interface Product {
    id: number;
    name: string;
}

function printId(item: User) {
    console.log(`ID: ${item.id}`);
}

const laptop: Product = { id: 101, name: "MacBook Pro" };

// ¡Esto es perfectamente válido en TS!
printId(laptop);
```
**Comparativa**:
- **Java/C++**: El compilador pregunta: "¿Cómo se llama tu clase y de quién heredas?".
- **TypeScript**: El compilador pregunta: "¿Tienes las propiedades que necesito con los tipos adecuados?".

### 1.2. El Ecosistema y Configuración Profesional

No usamos TypeScript global. Lo gestionamos por proyecto para evitar el "hell" de versiones.

**Setup Inicial:**
```bash
mkdir ts-mastery && cd ts-mastery
npm init -y
npm install typescript tsx -D  # tsx es el reemplazo moderno de ts-node
npx tsc --init
```

Configuración Crítica (`tsconfig.json`): Como arquitecto, estos son tus "non-negotiables" para un proyecto escalable:
```JSON
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,                // Habilita todas las comprobaciones estrictas
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "noUnusedLocals": true,        // Limpieza de código
    "noImplicitReturns": true,      // Evita retornos accidentales 'undefined'
    "exactOptionalPropertyTypes": true // Rigor en propiedades opcionales
  }
}
```

### 1.3. Los "Ciudadanos Especiales" del Sistema de Tipos

A diferencia de C++, donde `void` es simple, en TS tenemos matices importantes:
- `any`: Desactiva el compilador. Prohibido en producción salvo casos de migración extrema.
- `unknown`: La versión segura de `any`. Te obliga a realizar una comprobación de tipo (Type Guard) antes de usar la variable.
- `never`: Representa valores que nunca deberían ocurrir (ej. una función que siempre lanza una excepción o un loop infinito). Es fundamental para el análisis de flujo exhaustivo.

```Typescript
// Ejemplo de unknown vs any
let input: unknown = "Hola Mundo";

// Error: 'input' is of type 'unknown'
// console.log(input.toUpperCase()); 

if (typeof input === "string") {
    // Aquí TS hace "Narrowing" (estrechamiento) y ya sabe que es string
    console.log(input.toUpperCase()); 
}
```

### 1.4. Errores Comunes y Buenas Prácticas
1. **Error**: Intentar usar TypeScript como si fuera Java (abuso de clases para todo).
  - **Buena Práctica**: Usa `interface` o `type` para modelos de datos. Reserva las `class` para cuando necesites lógica de negocio vinculada a datos o inyección de dependencias.
2. **Error**: No activar el `strict: true`.
  - **Buena Práctica**: Sin modo estricto, TypeScript es solo "documentación cara". El rigor es lo que previene bugs.

## Ejercicios Prácticos (Módulo 1)

### Ejercicio 1: 
El Validador de Configuración Crea una función `processConfig(config: unknown)` que:

- Verifique si `config` es un objeto y no es null.
- Verifique si tiene una propiedad `retries` que sea de tipo `number`.
- Si cumple, imprima "Configuración válida". Si no, lance un error descriptivo. Objetivo: Practicar el uso de `unknown` y Type Guards manuales.

### Ejercicio 2: 
Exhaustive Checking Crea un tipo Action que sea una unión de literales: `'CREATE' | 'UPDATE' | 'DELETE'`. Escribe una función que use un `switch` para procesar estas acciones. Usa el tipo never para asegurar en tiempo de compilación que si mañana alguien añade `'ARCHIVE'` a `Action`, el compilador de un error si no has actualizado el `switch`.