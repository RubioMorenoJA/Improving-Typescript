export interface Identifiable {
    id: string;
}

export interface User {
    name: string;
    age: number;
}

export interface Product {
    title: string;
    price: number;
}

type OptionalExceptId<T> = Identifiable & {
    [P in keyof T]?: T[P];
};

type OptionalExceptIdWithPartial<T> = Identifiable & Partial<T>

const optionalUser: OptionalExceptId<User> = { id: "1" };
const optionalUser2: OptionalExceptId<User> = { id: "1", name: "Pope" };
const optionalUser3: OptionalExceptId<User> = { id: "1", name: "Pope", age: 34 };
const optionalUser4: OptionalExceptId<User> = { id: "1", age: 34 };
try {
    // Just to see the error
    const optionalUserWrong: OptionalExceptId<User> = { name: "Pope", age: 34 };
} catch(error: any) {
    console.log(`Error with User: ${error.message}`)
}
const optionalProduct: OptionalExceptId<Product> = { id: "1" };
const optionalProduct2: OptionalExceptId<Product> = { id: "1", title: "glass" };
const optionalProduct3: OptionalExceptId<Product> = { id: "1", title: "glass", price: 34 };
const optionalProduct4: OptionalExceptId<Product> = { id: "1", price: 34 };
try {
    // Just to see the error
    const optionalProductWrong: OptionalExceptId<Product> = { title: "glass", price: 34 };
} catch(error: any) {
    console.log(`Error with Product: ${error.message}`)
}