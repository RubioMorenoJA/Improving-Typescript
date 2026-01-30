# Módulo 2: Modelado de Datos Avanzado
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