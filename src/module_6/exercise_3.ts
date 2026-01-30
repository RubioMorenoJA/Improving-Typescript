import type { Buy } from "./exercise_2";

type StrictOmit<T, K extends keyof T> = Omit<T, K>