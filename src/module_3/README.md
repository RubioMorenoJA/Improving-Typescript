
# Módulo 3: OOP Avanzada y Patrones en TypeScript## Ejercicios Prácticos (Módulo 3)

### Ejercicio 1: 
**Refactorización de TaskManager** Reescribe tu clase `TaskManager` de la Fase 1 usando **Parameter Properties** en el constructor. Además, haz que el array de tareas sea verdaderamente privado usando `#tasks` y expón un getter para obtener una copia del array (para evitar que alguien externo lo modifique con `.push()`).
> Implemented on `src/intermediate_proyect/task_manager_cli.ts`

### Ejercicio 2: 
**El Singleton de Configuración** Crea una clase `AppConfig` que:
1. Siga el patrón Singleton.
2. Tenga una propiedad `readonly mode: "dev" | "prod"`.
3. Tenga una propiedad privada `#apiKey`.
4. Solo permita leer la `apiKey` mediante un método, pero oculte parte de ella (ej: `API-XXXX-1234`).