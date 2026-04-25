import { readTodo, writeTodo } from "../storage.js";

export async function editTask(id, name, description) {
    try {
        const todoList = await readTodo();

        if (Object.keys(todoList).length !== 0) {
            const todo = todoList[id];
            if (todo) {
                if (name === "") {
                    console.error("Name cannot be empty.");
                } else if (name) {
                    console.log(`Name changing from ${todoList[id].name} --> ${name}`);
                    todoList[id].name = name;
                }
                if (description !== undefined) {
                    console.log(`Description changing from ${todoList[id].description} --> ${description}`);
                    todoList[id].description = description;
                }

                if (name || description !== undefined) {
                    await writeTodo(todoList);
                } else {
                    console.log("No name or description found. Nothing changes.");
                }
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
