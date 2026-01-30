import type { Identifiable, User, Product } from "./exercise_1";

export type Buy = Identifiable & User & Product;

type DeepReadonly<T> = {
    readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P]
};

const buy: Buy = { id: "1", name: "Pope", age: 34, title: "glass", price: 34 }
type ReadonlyBuy = DeepReadonly<Buy>
// No console errors because of the translation to JS
const readonlyBuy: ReadonlyBuy = {...buy}
const directReadonlyBuy: DeepReadonly<Buy> = {...buy}
console.log("")