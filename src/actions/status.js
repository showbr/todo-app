import { readTodo, writeTodo } from "../storage.js";
import { isEmpty } from "../utils.js";

export async function changeStatus(id, completed) {
    try {
        const todoList = await readTodo();

        if (!isEmpty(todoList)) {
            const todo = todoList[id];
            let statusChanged;
            if (todo) {
                if (completed === true) {
                    statusChanged = completeTask(todoList, id);
                } else {
                    statusChanged = uncompleteTask(todoList, id);
                }

                if (statusChanged) await writeTodo(todoList);

            } else {
                console.error(`Invalid id. Try 'node index.js ${completed ? "done" : "undone"} --help' for more information.`);
            }

        } else {
            console.error("Todo list is empty. Try 'node index.js add --help' for more information.");
        }
    } catch (e) {
        console.error(`Error trying to change the task status to ${completed ? "completed" : "not completed"} ${id}: ${e.message}`);
    }
}

function completeTask(todoList, id) {
    if (todoList[id].completed) {
        console.log(`Task ${todoList[id].name} was already completed. Nothing changed.`);
        return false;
    }

    todoList[id].completed = true;
    todoList[id].completedAt = new Date().toISOString();
    console.log(`Task ${todoList[id].name} is now completed`);
    return true;
}

function uncompleteTask(todoList, id) {
    if (!todoList[id].completed) {
        console.log(`Task ${todoList[id].name} was already not completed. Nothing changed.`);
        return false;
    }

    todoList[id].completed = false;
    todoList[id].completedAt = null;
    console.log(`Task ${todoList[id].name} is now not completed`);
    return true;
}