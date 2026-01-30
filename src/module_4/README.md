# Módulo 4: El Poder de los Genéricos
En Java o C++, los genéricos suelen usarse para colecciones. En TypeScript, los genéricos son una herramienta de metaprogramación que permite crear relaciones entre tipos de entrada y salida.

## Objetivos de aprendizaje
- Crear funciones y clases reutilizables sin perder el tipado.
- Implementar Generic Constraints (`extends`).
- Entender la Inferencia de tipos en genéricos.

### 4.1. ¿Por qué Genéricos? (Inferencia vs Any)

A diferencia de Java, donde los genéricos sufren de Type Erasure (en runtime no sabes qué tipo eran), en TS los genéricos sirven para que el compilador "recuerde" el tipo exacto.
```Typescript
// ❌ Pierdes la información del tipo
function identityAny(arg: any): any { return arg; }

// ✅ Conservas el tipo exacto
function identity<T>(arg: T): T { return arg; }

const res = identity("Hola"); // TS sabe que 'res' es un string literal "Hola"
```

### 4.2. Constraints (Restricciones)

A veces no quieres que `T` sea cualquier cosa. Quieres que `T` tenga, al menos, ciertas propiedades. Aquí usamos `extends`.
```Typescript
interface HasId {
    id: string | number;
}

function logEntity<T extends HasId>(entity: T): void {
    console.log(`Checking entity: ${entity.id}`);
}

logEntity({ id: 1, name: "Product" }); // OK
logEntity({ name: "User" }); // ❌ ERROR: Falta 'id'
```

### 4.3. Clases Genéricas

Ideales para patrones como Repositories o Data Wrappers.
```Typescript
class DataResponse<T> {
    constructor(
        public data: T,
        public status: number,
        public success: boolean
    ) {}
}

const userRes = new DataResponse({ name: "Alex" }, 200, true);
// userRes.data.name es reconocido automáticamente
```

### 4.4 `typeof` tips
En referencia al proyecto intermedio `src/intermediate_proyect/generic_manager_cli.ts`
#### 1. El problema: `typeof` es limitado

El operador `typeof` es un operador de JavaScript en runtime. Solo conoce los tipos básicos del motor V8.
| Entrada | Resultado de `typeof` |
|--------|---------------------|
| `class User {}` | `"function"` (Las clases son azúcar sintáctico de funciones) |
| `const u = new User()` | `"object"` |
| `[] (Array)` | `"object"` |
| `null`| `"object"` (Un error histórico de JS) |
Como ves, `typeof` no te sirve para distinguir entre un `Task` y un `Process`.

#### 2. La solución "Reflexiva": `constructor.name`

Cada instancia en JS tiene una propiedad que apunta a su función constructora. Esa función tiene una propiedad `.name`.
```Typescript
class Task { id = "1"; }
const myTask = new Task();

console.log(myTask.constructor.name); // "Task"
```
#### ⚠️ El Peligro del Arquitecto: Minificación

En proyectos reales, usamos herramientas como Terser, UglifyJS o esbuild para reducir el tamaño del código antes de enviarlo a producción. Estas herramientas renombran las clases para ahorrar espacio.
- En desarrollo: `class TaskManager` -> `"TaskManager"`
- En producción: `class TaskManager` -> `"t"`

**Veredicto**: No confíes en `constructor.name` para lógica de negocio crítica si tu código va a ser minificado (web frontend). Para aplicaciones Node.js (backend) suele ser más seguro, pero sigue siendo arriesgado.
#### 3. La solución "Estructurada": Discriminantes Estáticos

Esta es la forma más robusta y preferida en el ecosistema TypeScript. Consiste en definir explícitamente el nombre del tipo.
```Typescript
interface Identifiable {
    readonly kind: string; // Etiqueta obligatoria
    id: string;
}

class Task implements Identifiable {
    readonly kind = "Task"; // La etiqueta sobrevive a la minificación
    constructor(public id: string) {}
}

// Ahora en tu GenericManager:
public printItems(): void {
    const items = this.getItems();
    if (items.length > 0) {
        // Accedemos a la propiedad 'kind' que definimos nosotros
        console.log(`Printing items of type: ${items[0].kind}`);
    }
}
```
#### 4. El operador `instanceof`

Si lo que quieres es verificar si un objeto pertenece a una clase específica (no solo obtener su nombre), `instanceof` es muy fiable y rápido.
```Typescript
if (item instanceof Task) {
    // Aquí TS hace narrowing automático a Task
    console.log(item.deadline); 
}
```
#### 5. Metaprogramación: `reflect-metadata`

Si vienes de Java (Spring) o C# (.NET), estarás acostumbrado a los Anotaciones/Decoradores. En TS existe una librería llamada `reflect-metadata` que permite guardar y leer metadatos de las clases en runtime. Es lo que usa NestJS por debajo.
```Typescript
import "reflect-metadata";

function SetClassName(name: string) {
    return Reflect.metadata("custom:className", name);
}

@SetClassName("UserClass")
class User {}

const className = Reflect.getMetadata("custom:className", User);
console.log(className); // "UserClass" (Inmune a minificación)
```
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