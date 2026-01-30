export type TaskStatus = "todo" | "in-progress" | "done";

interface Identifiable {
    id: string;
    readonly kind: string;
}

export interface Process extends Identifiable {
    progress: number;
    name: string;
    status: TaskStatus;
}

interface BaseTask extends Identifiable {
    title: string;
    status: TaskStatus;
}

interface SimpleTask extends BaseTask {
    readonly type: "simple";
}

interface DeadlineTask extends BaseTask {
    readonly type: "deadline";
    deadline: Date;
}

export type Task = SimpleTask | DeadlineTask;

export const printTask = (task: Task): void => {
    console.log(`- Task ${task.title}: ${task.status}`);
    if (task.type === "deadline") console.log(`--> Task deadline: ${task.deadline}`);
}

export const printProcess = (process: Process): void => {
    console.log(`- Process ${process.name}: ${process.status}`);
}

export type DeepUpdatableExceptIdentifiable<T extends Identifiable> = Pick<T, "id"> & Partial<Omit<T, keyof Identifiable>>;

// My code
// export class GenericManager<T extends Identifiable> {

// Teacher's code
export class GenericManager<T extends Identifiable & { status: TaskStatus }> {
    #items: Array<T>;

    constructor(items: T | Array<T>) {
        this.#items = Array.isArray(items) ? items : [items];
    }

    public addItem(item: T): void {
        this.#items.push(item)
    }

    public addItems(...items: T[]): void {
        this.#items.push(...items)
    }

    public printItems(print: (item: T) => void): void {
        GenericManager.printItems<T>(this.getItems(), print);
    }

    public getItemsByStatus(status: TaskStatus): Array<T> {
        return this.#items.filter(item => {
            // Setting & { status: TaskStatus } defining the class we can avoid the next line. which is more correct.
            // const newItem = item as Record<string, unknown>; 
            // return newItem.status === status;
            return item.status === status;
        });
    }

    public getItems(): Array<T> {
        return this.#items.slice()
    }

    public updateItem(id: string, data: DeepUpdatableExceptIdentifiable<T>): void {
        const index = this.#items.findIndex(item => item.id === id);
        if (index === -1) return;
            this.#items[index] = {
                ...this.#items[index],
                ...data,
        } as T;
    }

    public static printItems<T extends Identifiable & { status: TaskStatus }>(items: Array<T>, print: (item: T) => void): void {
        if (items.length > 0 && typeof items[0] !== "undefined") { 
            console.log(`${items[0].kind} items:`);
            items.forEach(item => print(item));
        }
    }
}
