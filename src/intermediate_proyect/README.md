# 🏗️ Proyecto Intermedio
### Fase 1: Task Manager CLI

Vamos a construir la base de un gestor de tareas que soporte diferentes tipos de entrada y estados. Aplicaremos lo visto: **Tipado Estructural, Uniones Discriminadas y Narrowing**.

#### Requerimientos de la Fase 1:

1. Modelo de Datos:
    - Crea un tipo `TaskStatus`: `"todo" | "in-progress" | "done"`.
    - Crea una interfaz `BaseTask` con `id` (string), `title` (string) y `status` (TaskStatus).
    - Crea dos tipos de tareas:
      - `SimpleTask`: No tiene propiedades extra.
      - `DeadlineTask`: Tiene una propiedad `deadline` de tipo `Date`.
    - Crea la unión discriminada `Task = SimpleTask | DeadlineTask`. Necesitarás un campo `type ("simple" | "deadline")` para distinguirlas.

2. Lógica de Gestión:
    - Crea una clase `TaskManager`.
    - Debe tener un array privado de `tasks`.
    - Método `addTask(task: Task): void`.
    - Método `printTasks(): void`: Debe imprimir el título de la tarea y, solo si es una `DeadlineTask`, imprimir la fecha límite formateada.

**Tu Reto Extra**: Implementa un método `getTasksByStatus(status: TaskStatus): Task[]`. Debido a tu `tsconfig.json` con `noUncheckedIndexedAccess`, ten cuidado al acceder a los elementos del array.

### Fase 2: Task Manager como clase genérica
Modifica tu `TaskManager` para que sea una clase genérica. Ahora no solo debe manejar `Task`, sino cualquier objeto que extienda de una nueva interfaz `Identifiable` (que solo tenga un `id`).
- ¿Cómo cambiaría el método `printTasks` si ahora no sabemos si el objeto tiene un `title`?
- Pista: Tendrás que usar Type Guards o interfaces más específicas.

### Fase 3: 🚀 Desafío de Proyecto: El Validador Automático
En nuestro `GenericManager`, queremos un método llamado `updateItem`.
- Debe recibir el `id` del item.
- Debe recibir un objeto con los cambios.
- **Restricción de Arquitectura**: El objeto de cambios **no puede permitir** cambiar el `id` ni el `kind` (deben ser de solo lectura).
- Usa lo aprendido en este módulo para tipar el argumento de `changes`.