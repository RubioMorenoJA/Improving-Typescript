# Módulo 4: El Poder de los Genéricos
## Ejercicios Prácticos (Módulo 4)

### Ejercicio 1: 
**El Repositorio Genérico** Crea una interfaz `Entity` que tenga un `id: string`. Luego, crea una clase genérica `Repository<T extends Entity>` que gestione una colección privada de elementos. Debe incluir:
- `add(item: T): void`
- `getById(id: string): T | undefined`
- `getAll(): T[]`

### Ejercicio 2: 
**Función de Transformación (Mapper)** Escribe una función genérica `mapData<T, U>(input: T[], transformer: (item: T) => U): U[]`.
- Pruebala transformando un array de números en un array de strings.
- Pruebala transformando un array de objetos `User` en un array de sus `id`.