# Módulo 1: Fundamentos de Arquitectura y Sistema de Tipos
## Ejercicios Prácticos (Módulo 1)

### Ejercicio 1: 
El Validador de Configuración Crea una función `processConfig(config: unknown)` que:

- Verifique si `config` es un objeto y no es null.
- Verifique si tiene una propiedad `retries` que sea de tipo `number`.
- Si cumple, imprima "Configuración válida". Si no, lance un error descriptivo. Objetivo: Practicar el uso de `unknown` y Type Guards manuales.

### Ejercicio 2: 
Exhaustive Checking Crea un tipo Action que sea una unión de literales: `'CREATE' | 'UPDATE' | 'DELETE'`. Escribe una función que use un `switch` para procesar estas acciones. Usa el tipo never para asegurar en tiempo de compilación que si mañana alguien añade `'ARCHIVE'` a `Action`, el compilador de un error si no has actualizado el `switch`.