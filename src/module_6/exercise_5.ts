import type { Buy } from "./exercise_2";

const actions = {
    setLoading: (val: boolean) => ({ type: "SET_LOADING", payload: val }),
    setCount: (count: number) => ({ type: "SET_COUNT", payload: count })
}

type ReturnTypesMap<T> = {
    [P in keyof T]: T[P] extends (...args: any) => any ? ReturnType<T[P]> : never;
}