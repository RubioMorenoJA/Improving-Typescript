# Módulo 5: Funciones Avanzadas y Sobrecarga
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