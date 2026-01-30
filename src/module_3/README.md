# Módulo 3: OOP Avanzada y Patrones en TypeScript
En Java/C++, las clases son la unidad básica. En TS, las clases conviven con tipos e interfaces. Vamos a ver cómo TS simplifica la escritura de clases y cómo manejar la visibilidad real.

## Objetivos de aprendizaje
- **Parameter Properties**: Reducción de boilerplate en constructores.
- **Modificadores de acceso**: `private`, `protected`, `public` y el nuevo `#private` de JS.
- **Readonly**: Inmutabilidad a nivel de propiedad.
- **Getters/Setters**: Control de acceso profesional.

### 3.1. Parameter Properties (Ahorro de código)

En Java, declaras el campo, lo pasas al constructor y lo asignas. En TS, puedes hacer todo en una línea.
```Typescript
// ❌ Estilo Verboso (Java-like)
class User {
    private id: string;
    constructor(id: string) {
        this.id = id;
    }
}

// ✅ Estilo TypeScript Senior
class User {
    constructor(
        public readonly id: string,
        private email: string,
        protected role: string = "guest" // Valor por defecto
    ) {} // No hace falta asignar nada en el cuerpo
}
```
### 3.2. Visibilidad: `private` vs `#`
- `private` de TS: Es **"soft private"**. Solo existe en tiempo de compilación. Si alguien usa tu código desde JavaScript puro, podrá acceder a la propiedad.
- `#` (Private Fields de ES2022): Es **"hard private"**. El motor de JS garantiza que nadie fuera de la clase pueda leerlo, ni siquiera en runtime.

### 3.3. Getters y Setters

Úsalos para validación o campos calculados. En TS se definen con las palabras clave `get` y `set`.
```Typescript
class Account {
    private _balance: number = 0;

    get balance(): number { return this._balance; }

    set balance(value: number) {
        if (value < 0) throw new Error("Balance cannot be negative");
        this._balance = value;
    }
}
```

## Ejercicios Prácticos (Módulo 3)

### Ejercicio 1: 
**Refactorización de TaskManager** Reescribe tu clase `TaskManager` de la Fase 1 usando **Parameter Properties** en el constructor. Además, haz que el array de tareas sea verdaderamente privado usando `#tasks` y expón un getter para obtener una copia del array (para evitar que alguien externo lo modifique con `.push()`).
> Implemented on `src/intermediate_proyect/task_manager_cli.ts`

### Ejercicio 2: 
**El Singleton de Configuración** Crea una clase `AppConfig` que:
1. Siga el patrón Singleton.
2. Tenga una propiedad `readonly mode: "dev" | "prod"`.
3. Tenga una propiedad privada `#apiKey`.
4. Solo permita leer la `apiKey` mediante un método, pero oculte parte de ella (ej: `API-XXXX-1234`).