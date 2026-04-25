import { readTodo, writeTodo } from "../storage.js";
import { isEmpty } from "../utils.js";

export async function clearTasks() {
    try {
        const todoList = await readTodo();
        const entries = Object.entries(todoList);
        const tasksRemoved = [];

        if (!isEmpty(todoList)) {
            for (let [id, task] of entries) {
                if (task.completed) {
                    tasksRemoved.push(task.name);
                    delete todoList[id];
                }
            }

            if (tasksRemoved.length !== 0) {
                await writeTodo(todoList);
                console.log(`Tasks removed: ${tasksRemoved.join(", ")}`);
            } else {
                console.log(`No tasks to be removed`);
            }

        } else {
            console.error("Todo list is empty. Try 'node index.js add --help' for more information.");
        }
    } catch (e) {
        console.error(`Error trying to clear the tasks: ${e.message}`);
    }
}