import { readTodo } from "../storage.js";
import { isEmpty } from "../utils.js";

const indentation = "    ";

export async function listTodos(searchId) {
    try {
        const todoList = await readTodo();

        if (!isEmpty(todoList)) {
            if (searchId) {
                printTodoById(todoList, searchId);
                return;
            }
            printTodos(todoList);

        } else {
            console.error("Todo list is empty. Try 'node index.js add --help' for more information.");
        }
    } catch (e) {
        console.error(`Error trying to list the todos: ${e.message}`);
    }
}

function printTodos(todoList) {
    const entries = Object.entries(todoList);
    let count = 0;
    for (let [id, task] of entries) {
        printInfo(id, task);
        count++;
        if (count < entries.length) console.log();
    }
}

function printTodoById(todoList, id) {
    const todo = todoList[id];
    if (todo) {
        printInfo(id, todo);
    } else {
        console.error("Invalid id. Try 'node index.js list --help' for more information.");
    }
}

function printInfo(id, task) {
    console.log(`Task: ${task.name} | id: ${id}`);
    if (task.description) console.log(indentation + `Description: ${task.description}`);
    console.log(indentation + `Status: ${task.completed ? "Completed [✓]" : "Not completed [X]"}`);
    console.log(indentation + `Start date: ${new Date(task.createdAt).toLocaleDateString("sv")}`); // convert time to format YYYY-MM-DD (Swedish)
    if (task.completedAt) console.log(indentation + `Completed at: ${new Date(task.completedAt).toLocaleDateString("sv")}`);
}