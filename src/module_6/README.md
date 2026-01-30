# Módulo 6: Type-Level Programming (Heavy Artillery)
Aquí es donde TypeScript se separa de Java y C++. Vamos a tratar al sistema de tipos no como una lista de etiquetas, sino como un lenguaje de programación funcional en sí mismo.
## Objetivos de aprendizaje
- Conditional Types: Lógica `if-else` en los tipos.
- Mapped Types: Transformar una interfaz en otra automáticamente.
- Utility Types Profundos: Cómo funcionan por dentro `Pick`, `Omit` y `Partial`.
- Operador `keyof`: Obtener las llaves de un objeto como una unión de literales.
### 6.1. El operador `keyof` e Index Access Types

Imagina que quieres una función que obtenga cualquier valor de un objeto de forma segura.
```Typescript
interface User {
    id: number;
    name: string;
}

// 'K' solo puede ser "id" | "name"
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const user: User = { id: 1, name: "Gemini" };
const name = getProperty(user, "name"); // Retorna 'string'
// getProperty(user, "age"); // ❌ ERROR: "age" no existe en User
```

En lenguajes como Python o Java, usarías reflexión para obtener las propiedades de un objeto. En TS, keyof toma un tipo de objeto y produce una unión de literales de sus llaves.
```Typescript
interface ServiceConfig {
    port: number;
    host: string;
    protocol: "http" | "https";
}

// Type ConfigKeys = "port" | "host" | "protocol"
type ConfigKeys = keyof ServiceConfig; 

// Uso en funciones: "Generic Constraints with Keyof"
function getConfigValue<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}
```
**Análisis**: `T[K]` es un Indexed Access Type. Si `K` es `"port"`, el compilador sabe exactamente que el retorno es `number`. Esto elimina la necesidad de castings o de devolver `any`.
### 6.2. Mapped Types (Tipos Mapeados)

Permiten crear nuevos tipos basados en uno existente. Muy útil para estados de formularios o actualizaciones parciales.
```Typescript
type ReadonlyUser = {
    readonly [P in keyof User]: User[P];
};
```

Un "Mapped Type" es como un `map()` para tipos. Permite iterar sobre las llaves de un tipo y transformarlas.

**Sintaxis Base**:

`{ [Propiedad in Llaves]: NuevoTipo }`

**Ejemplo: El modificador de inmutabilidad**

Supongamos que quieres que todas las propiedades de una interfaz sean `readonly` y opcionales:
```Typescript
type Flexible<T> = {
    readonly [P in keyof T]?: T[P];
};

interface User { id: string; name: string; }
type ReadonlyUser = Flexible<User>; 
// Resulta en: { readonly id?: string; readonly name?: string; }
```
**Removiendo modificadores:**

Puedes usar `-` para quitar `readonly` o el signo `?`. Esto es común en ORMs para convertir un objeto de base de datos (con IDs opcionales) en un objeto de dominio (con IDs obligatorios).
```Typescript
type Concrete<T> = {
    [P in keyof T]-?: T[P]; // El '-?' elimina la opcionalidad
};
```

### 6.3. Conditional Types (Tipos Condicionales)

La sintaxis es similar al operador ternario: `T extends U ? X : Y`.
```Typescript
type IsString<T> = T extends string ? "Sí" : "No";

type A = IsString<string>; // "Sí"
type B = IsString<number>; // "No"
```

La joya de la corona. Permite que un tipo sea `A` o `B` basándose en una condición. Sintaxis: `T extends U ? X : Y`
```Typescript
type IsArray<T> = T extends any[] ? "Es Array" : "No es Array";

type Test1 = IsArray<string[]>; // "Es Array"
type Test2 = IsArray<number>;   // "No es Array"
```

**La naturaleza distributiva**:

Si pasas una unión a un tipo condicional, TS aplica la lógica a cada miembro de la unión por separado. Esto es vital para filtrar tipos:
```Typescript
// Filtra tipos que NO sean funciones
type NonFunctionKeys<T> = {
    [K in keyof T]: T[K] extends Function ? never : K
}[keyof T];

interface Developer {
    name: string;
    salary: number;
    writeCode: () => void;
}

type DevData = NonFunctionKeys<Developer>; // "name" | "salary"
```

### 6.4. El Operador `infer` (Inferencia en caliente)

Dentro de una condición, puedes usar `infer` para "extraer" un tipo de dentro de otro. Es como hacer pattern matching.

**Ejemplo: Obtener el tipo de retorno de una Promesa**
```Typescript
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type Response = Promise<string>;
type PlainText = UnwrapPromise<Response>; // string
```

### 6.5. Template Literal Types

Introducidos en versiones recientes, permiten manipular strings a nivel de tipo. Muy útiles para arquitecturas de eventos o CSS-in-JS.
```Typescript
type EventName<T extends string> = `${T}Changed`;
type UserEvents = EventName<"name" | "email">; // "nameChanged" | "emailChanged"

// Combinación potente:
type GetterName<T extends string> = `get${Capitalize<T>}`;
type UserGetters = GetterName<"id" | "name">; // "getId" | "getName"
```

## Ejercicios Prácticos (Módulo 6)

### Ejercicio 1: 
**El "Updater" Universal** Crea un tipo genérico llamado `OptionalExceptId<T>`.
- Debe recibir un tipo `T` que tenga una propiedad `id`.
- Debe devolver un nuevo tipo donde **todas** las propiedades sean opcionales (`?`), excepto el `id`, que debe seguir siendo obligatorio.
- _Pista_: Tendrás que usar `Partial<T>` o un Mapped Type con `keyof`.

### Ejercicio 2: 
**Deep Readonly (Recursivo)** Crea un tipo `DeepReadonly<T>`.
- A diferencia del `Readonly<T>` de TS (que es superficial), este debe hacer que si una propiedad es otro objeto, ese objeto también sea `readonly`.
- Usa tipos condicionales para detectar si una propiedad es un objeto y aplicar la recursividad.

### Ejercicio 3: 
**El tipo `StrictOmit`** El `Omit<T, K>` nativo de TS no se queja si intentas omitir una llave que no existe. Crea un `StrictOmit<T, K>` que:
- Reciba un tipo `T`.
- Reciba una llave `K` que obligatoriamente debe pertenecer a `keyof T`.
- Devuelva el tipo sin esa llave.

### Ejercicio 2: 


### Ejercicio 2: 