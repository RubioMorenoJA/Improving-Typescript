type TaskStatus = "todo" | "in-progress" | "done";

interface BaseTask {
    id: string;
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

type Task = SimpleTask | DeadlineTask;

export class TaskManager {
    #tasks: Array<Task>;

    constructor(tasks: Task | Array<Task>) {
        this.#tasks = Array.isArray(tasks) ? tasks : [tasks];
    }

    public addTask(task: Task): void {
        this.#tasks.push(task)
    }

    public printTasks(): void {
        console.log("Tasks:");
        TaskManager.printTasks(this.#tasks);
    }

    public getTasksByStatus(status: TaskStatus): Array<Task> {
        return this.#tasks.filter(task => task.status === status);
    }

    public getTasks(): Array<Task> {
        return this.#tasks.slice()
    }

    static printTasks(tasks: Array<Task>): void {
        tasks.forEach(task => {
            console.log(`- Task ${task.title}`);
            if (task.type === "deadline") console.log(`--> Task deadline: ${task.deadline}`);
        });
    }
}