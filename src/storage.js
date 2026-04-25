import fs from "fs/promises";
import path from "path";

const __dirname = import.meta.dirname;
const filePath = path.join(__dirname, "../", "todoList.json");

export async function readTodo() {
    try {
        const todoFile = await fs.readFile(filePath, "utf8");
        return JSON.parse(todoFile);
    } catch (e) {
        if (e.code === "ENOENT") {
            console.log("Todo file not found, creating a new...")
            await fs.writeFile(filePath, "{}", "utf8");
            console.log(`File created at ${path.relative(__dirname, filePath)}`);
            return {};
        }
        else if (e instanceof SyntaxError) {
            throw new Error("Todo file is corrupted. Please fix or delete it.");
        }
        else {
            throw new Error(`An unexpected error has happened: ${e})`);
        }
    }
}

export async function writeTodo(todo) {
    try {
        const stringTodo = JSON.stringify(todo, null, 2);
        await fs.writeFile(filePath, stringTodo, "utf8");
    } catch (e) {
        throw new Error(`An unexpected error has happened: ${e})`);
    }
}