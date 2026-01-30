# Módulo 6: Type-Level Programming (Heavy Artillery)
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