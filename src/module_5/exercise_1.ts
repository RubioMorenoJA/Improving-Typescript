// The following two elements represents a Type Guard
const TASK_STATUSES = ["todo", "in-progress", "done"] as const;

function isTaskStatus(value: string): value is TaskStatus {
    return TASK_STATUSES.includes(value as TaskStatus);
}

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

    public getTaskById(id: string): Task | undefined {
        return this.#tasks.find(task => task.id === id)
    }

    public getTasksByStatus(status: TaskStatus): Array<Task> {
        return this.#tasks.filter(task => task.status === status);
    }

    public findTask(status: TaskStatus): Array<Task>;
    public findTask(id: string): Task | undefined;
    public findTask(identifier: string | TaskStatus): Task | Array<Task> | undefined {
        if (isTaskStatus(identifier)) {
            return this.getTasksByStatus(identifier);
        }
        return this.getTaskById(identifier);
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

const taskManager = new TaskManager({ type: "simple", id: "1", status: "todo", title: "Simple task 1" })
taskManager.addTask({ type: "simple", id: "2", status: "in-progress", title: "Simple task 2"  })
taskManager.addTask({ type: "simple", id: "3", status: "done", title: "Simple task 3"  })
const task1 = taskManager.findTask("1");
if (task1) {
    TaskManager.printTasks([task1]);
}
const tasksInProgress = taskManager.findTask("in-progress");
TaskManager.printTasks(tasksInProgress);