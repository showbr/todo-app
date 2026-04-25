import { readTodo, writeTodo } from "../storage.js";
import { isEmpty } from "../utils.js";

export async function removeTask(id) {
    try {
        const todoList = await readTodo();

        if (!isEmpty(todoList)) {
            const todo = todoList[id];
            if (todo) {
                delete todoList[id];
                await writeTodo(todoList);
                console.log(`Task "${todo.name}" removed successfully`);

            } else {
                console.error("Invalid id. Try 'node index.js remove --help' for more information.");
            }

        } else {
            console.error("Todo list is empty. Try 'node index.js add --help' for more information.");
        }
    } catch (e) {
        console.error(`Error trying to remove the task ${id}: ${e.message}`);
    }
}