import { readTodo, writeTodo } from "../storage.js";
import { isEmpty } from "../utils.js";

export async function editTask(id, name, description) {
    try {
        const todoList = await readTodo();

        if (!isEmpty(todoList)) {
            const todo = todoList[id];
            if (todo) {
                let changed = false;

                if (name === "") {
                    console.error("Name cannot be empty.");
                } else if (name) {
                    console.log(`Name changing from ${todo.name} --> ${name}`);
                    todo.name = name;
                    changed = true;
                }

                if (description !== undefined) {
                    console.log(`Description changing from ${todo.description || "(empty)"} --> ${description || "(empty)"}`);
                    todo.description = description || null;
                    changed = true;
                }

                if (changed) await writeTodo(todoList);
                else console.log("No name or description found. Nothing changes.");

            } else {
                console.error("Invalid id. Try 'node index.js edit --help' for more information.");
            }

        } else {
            console.error("Todo list is empty. Try 'node index.js add --help' for more information.");
        }
    } catch (e) {
        console.error(`Error trying to edit the task ${id}: ${e.message}`);
    }
}
