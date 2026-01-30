# Módulo 5: Funciones Avanzadas y Sobrecarga
En C++ y Java, la sobrecarga de funciones (overloading) consiste en escribir la misma función varias veces con distintos argumentos. En TypeScript/JavaScript, solo puede existir una implementación de la función en runtime. Por tanto, la sobrecarga en TS es meramente una "capa de documentación" para el compilador.

## Objetivos de aprendizaje
- Implementar Sobrecarga de Funciones correctamente.
- Entender los Rest Parameters y el operador Spread.
- Diferenciar la sobrecarga en TS vs Java/C++.

### 5.1. Sobrecarga de Funciones (The TS Way)

Debes declarar las "firmas" (signatures) y luego una única implementación compatible con todas ellas.
```Typescript
// Firmas (Signatures) - Lo que el usuario ve
function makeDate(timestamp: number): Date;
function makeDate(m: number, d: number, y: number): Date;

// Implementación (Solo una) - Debe cubrir todos los casos anteriores
function makeDate(mOrTimestamp: number, d?: number, y?: number): Date {
  if (d !== undefined && y !== undefined) {
    return new Date(y, mOrTimestamp, d);
  } else {
    return new Date(mOrTimestamp);
  }
}

makeDate(12345678); // OK
makeDate(5, 5, 2023); // OK
// makeDate(5, 5); // ❌ ERROR: No hay firma que acepte 2 parámetros
```

### 5.2. Rest Parameters (Operador `...`)

A diferencia de los `args[]` de Java, TS permite tipar arrays de argumentos variables de forma muy precisa.
```Typescript
function sumAll(message: string, ...numbers: number[]): string {
    const total = numbers.reduce((acc, n) => acc + n, 0);
    return `${message}: ${total}`;
}
```

## Ejercicios Prácticos (Módulo 5)

### Ejercicio 1: 
**El Buscador Sobrecargado** Crea una función llamada `findTask`.
- **Firma 1**: Si recibe un `string`, busca por `id`.
- **Firma 2**: Si recibe un `TaskStatus`, devuelve todas las tareas con ese estado.
- **Implementación**: Debe usar tu lógica de `TaskManager` previo para retornar una `Task` o un `Task[]`.

### Ejercicio 2: 
**Refactor del Proyecto (Generic Guard)** Vamos a solucionar el problema del casting en `GenericManager`.
- Modifica `GenericManager` para que acepte un segundo parámetro genérico `S` que represente el tipo de los estados posibles.
- Implementa una función que use `Rest Parameters` para permitir añadir múltiples items de golpe: `addItems(...items: T[]): void`