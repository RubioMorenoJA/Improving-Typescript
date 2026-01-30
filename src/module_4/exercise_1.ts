export interface Entity {
    id: string;
}

export interface User extends Entity{
    name: string;
    age: number;
}

export const showUsers = (users: User | Array<User> | undefined): void => {
    const showUser = (user: User): void => {
        console.log(`User: id=${user.id}; name=${user.name}; age=${user.age}.`)
    }
    if (!users) return;
    Array.isArray(users) ? users.forEach(user => showUser(user)) : showUser(users);
}

class Repository<T extends Entity> {
    #items: Array<T>;

    constructor(items: T | Array<T>) {
        this.#items = Array.isArray(items) ? items : [items]
    }

    public addItem(item: T): void {
        this.#items.push(item)
    }

    public getById(id: string): T | undefined {
        const item = this.#items.find(item => item.id === id)
        if (item) return item;
    }

    public getAll(): T[] {
        return this.#items.slice()
    }
}

const repository = new Repository<User>({ name: "Pope", age: 34, id: "Pope" })
repository.addItem({ name: "Julia", age: 28, id: "Julia" })
showUsers(repository.getById("Julia"))
showUsers(repository.getById("None"))
showUsers(repository.getAll())