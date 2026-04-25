import { readTodo } from "../storage.js";
import { isEmpty } from "../utils.js";

export async function checkStats() {
    try {
        const todoList = await readTodo();

        if (!isEmpty(todoList)) {
            let completed = 0;
            let notCompleted = 0;

            for (let task of Object.values(todoList)) {
                task.completed ? completed++ : notCompleted++;
            }

            console.log(`Total number of tasks: ${completed + notCompleted}`);
            console.log(`Pending tasks: ${notCompleted}`);
            console.log(`Completed tasks: ${completed}`);

        } else {
            console.error("Todo list is empty. Try 'node index.js add --help' for more information.");
        }
    } catch (e) {
        console.error(`Error trying check the tasks status: ${e.message}`);
    }
}