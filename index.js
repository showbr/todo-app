import { Command } from 'commander';
import { addTask } from "./src/actions/add.js";
import { listTodos } from "./src/actions/list.js";
import { removeTask } from "./src/actions/remove.js";
import { changeStatus } from "./src/actions/status.js";
import { editTask } from "./src/actions/edit.js";
import { checkStats } from "./src/actions/stats.js";
import { clearTasks } from "./src/actions/clear.js";

const program = new Command();

program
    .name("todo-app")
    .description("Simple command-line interface todo application")
    .version("1.0.0");

program.command("add")
    .description("Add an item into the todo list")
    .argument("<itemName>", "item name to be added")
    .option("-d, --description <description>", "description to be appended to the item")
    .action(async (item, options) => {
        await addTask(item, options.description);
        console.log(`New task added: ${item}`);
    });

program.command("list")
    .description("List all the items of the todo list")
    .argument("[itemId]", "id of the task to be listed")
    .action(async (itemId) => {
        await listTodos(itemId);
    });

program.command("remove")
    .description("Remove an item from the todo list")
    .argument("<itemId>", "id of the item to be removed")
    .action(async (itemId) => {
        await removeTask(itemId);
    });

program.command("done")
    .description("Complete a task from the list")
    .argument("<itemId>", "id of the item to be completed")
    .action(async (itemId) => {
        await changeStatus(itemId, true);
    });

program.command("undone")
    .description("Remove the completion status of a task")
    .argument("<itemId>", "id of the item to be uncompleted")
    .action(async (itemId) => {
        await changeStatus(itemId, false);
    });

program.command("edit")
    .description("Edit the parameters of the task selected")
    .argument("<itemId>", "id of the item to be edited")
    .option("-n, --name <name>", "new item name to be added")
    .option("-d, --description <description>", "new item description to be edited")
    .action(async (itemId, options) => {
        await editTask(itemId, options.name, options.description);
    });

program.command("stats")
    .description("Check the stats of all the tasks (total, pending and completed)")
    .action(async () => {
        await checkStats();
    })

program.command("clear")
    .description("Remove all the completed tasks")
    .action(async () => {
        await clearTasks();
    })

program.parse();