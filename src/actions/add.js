import { readTodo, writeTodo } from "../storage.js";

export async function todoAdd(name, description) {
    try {
        const todoList = await readTodo();
        const newId = findNextId(todoList);
        const newTask = {
            name: name,
            description: description || null,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null
        };

        todoList[newId] = { ...newTask };

        await writeTodo(todoList);

    } catch (e) {
        console.error(`Error trying to add the new task to the list: ${e.message}`);
    }
}

function findNextId(todoList) {
    const nextId = Math.max(...Object.keys(todoList).map(Number));
    return nextId === -Infinity ? 1 : nextId + 1;
}
