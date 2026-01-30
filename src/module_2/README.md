# Módulo 2: Modelado de Datos Avanzado

Ahora que entendemos cómo TS analiza el flujo del código, entremos en la arquitectura de datos. En Java usas clases para todo; en TS, usamos la composición de tipos.

## Objetivos de aprendizaje
- Diferenciar cuándo usar `type` vs `interface`.
- Dominar uniones (`|`) e intersecciones (`&`).
- Implementar **Discriminated Unions** (el patrón más importante en TS moderno).

### 2.1. Type Aliases vs Interfaces

Aunque se parecen, tienen propósitos distintos:
- **Interfaces**: Ideales para definir la "forma" de objetos y clases. Son extensibles (puedes declarar la misma interfaz dos veces y TS las une, esto se llama Declaration Merging).
- **Type Aliases**: Más potentes para lógica compleja. Pueden ser uniones, tipos primitivos mapeados, tuplas, etc. No se pueden reabrir para añadir campos.
-  **Regla de oro**: Usa `interface` para APIs públicas y estructuras de objetos que podrían ser extendidas. Usa `type` para lógica interna, uniones y transformaciones de datos.

### 2.2. Discriminated Unions (Uniones Discriminadas)

Este es el patrón que reemplaza muchas jerarquías de herencia complejas de Java/C++. Se basa en tener un campo común (un literal) que actúe como "etiqueta".

```Typescript
interface NetworkLoadingState {
    state: "loading"; // Literal como discriminante
}

interface NetworkErrorState {
    state: "error";
    code: number;
}

interface NetworkSuccessState {
    state: "success";
    data: string[];
}

type NetworkState = NetworkLoadingState | NetworkErrorState | NetworkSuccessState;

function logger(status: NetworkState) {
    // TS sabe exactamente qué propiedades existen basándose en 'state'
    switch (status.state) {
        case "loading":
            console.log("Cargando...");
            break;
        case "error":
            console.log(`Error código: ${status.code}`); // Seguro
            break;
        case "success":
            console.log(`Datos: ${status.data.join(", ")}`); // Seguro
            break;
    }
}
```

### 2.3. Intersecciones y tipos de utilidad básicos

Si la Unión es un `OR`, la Intersección (`&`) es un AND. Se usa para componer comportamientos.

```Typescript
type Timestamped = { createdAt: Date };
type User = { id: string; name: string };

type DbUser = User & Timestamped; // Debe tener las 3 propiedades
```

## Ejercicios Prácticos (Módulo 2)

### Ejercicio 1: 
El Sistema de Pagos Diseña un sistema de tipos para una pasarela de pagos.

- Crea una unión discriminada `PaymentMethod` que acepte:
  - `CreditCard`: requiere cardNumber (number) y cvv (number).
  - `PayPal`: requiere email (string).
  - `Crypto`: requiere walletAddress (string).
- Todas deben compartir una propiedad común `amount: number`.
- Escribe una función `processPayment(payment: PaymentMethod)` que use un switch para imprimir un mensaje específico según el método, accediendo solo a las propiedades válidas de ese método.

### Ejercicio 2: 
Refactor de Herencia a Composición Imagina que en Java tienes una clase `Shape` con subclases `Circle` y `Rectangle`. Tradúcelo a TypeScript usando una **Discriminated Union** llamada `Shape`.
- `Circle`: tiene `kind: "circle"` y `radius: number`.
- `Rectangle`: tiene `kind: "rectangle"`, `width: number` y `height: number`.
- Crea una función `calculateArea(shape: Shape): number`. Recuerda: **_πr²_** y **_w × h_**.