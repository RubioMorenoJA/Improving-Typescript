import type { User, Entity } from "./exercise_1.ts";


function MapData<T, U>(input: T[], transformer: (item: T) => U): U[] {
    let data: Array<U> = new Array<U>();
    input.forEach(item => data.push(transformer(item)));
    return data;
}

const numberArray = [1,2,3]
const numberToString = (num: number): string => {
    return num.toString()
}

const userArray = Array<User>({ name: "Pope", age: 34, id: "Pope" }, { name: "Julia", age: 28, id: "Julia" })
const userToEntity = (user: User): Entity => {
    return { id: user.id };
}

const stringArray = MapData<number, string>(numberArray, numberToString);
stringArray.forEach(s => console.log(`${s}`))
const entityArray = MapData<User, Entity>(userArray, userToEntity);
entityArray.forEach(entity => console.log(`${entity.id}`))