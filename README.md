# todo-app

A CLI todo list manager with persistent JSON storage, built with Node.js.

## Requirements

- Node.js 22+

## Installation

```bash
git clone <repository-url>
cd todo-app
npm install
```

## Usage

```bash
node index.js <command> [options]
```

## Commands

| Command | Description |
|---------|-------------|
| `add <name>` | Add a new task |
| `list [id]` | List all tasks or a specific one |
| `remove <id>` | Remove a task |
| `done <id>` | Mark a task as completed |
| `undone <id>` | Revert a task to not completed |
| `edit <id>` | Edit a task's name or description |
| `clear` | Remove all completed tasks |
| `stats` | Show total, pending and completed task counts |

## Options

### `add`

| Flag | Description |
|------|-------------|
| `-d, --description <description>` | Description to be appended to the task |

### `edit`

| Flag | Description |
|------|-------------|
| `-n, --name <name>` | New task name |
| `-d, --description <description>` | New task description |

## Examples

```bash
# Add a task
node index.js add "Buy groceries"

# Add a task with description
node index.js add "Buy groceries" --description "Rice, pasta, soda"

# List all tasks
node index.js list

# List a specific task
node index.js list 1

# Mark a task as completed
node index.js done 1

# Revert a task to not completed
node index.js undone 1

# Edit a task's name
node index.js edit 1 --name "New name"

# Edit a task's description
node index.js edit 1 --description "New description"

# Remove a task
node index.js remove 1

# Remove all completed tasks
node index.js clear

# Check task stats
node index.js stats
```

## Project Structure

```
todo-app/
├── src/
│   ├── actions/
│   │   ├── add.js      # Add task logic
│   │   ├── clear.js    # Clear completed tasks logic
│   │   ├── edit.js     # Edit task logic
│   │   ├── list.js     # List tasks logic
│   │   ├── remove.js   # Remove task logic
│   │   ├── stats.js    # Stats logic
│   │   └── status.js   # Done/undone task logic
│   ├── storage.js      # JSON file read/write
│   └── utils.js        # Shared utilities
├── index.js            # Entry point and CLI configuration
├── package.json
└── .gitignore
```

## Storage

Tasks are persisted in a `todoList.json` file generated at runtime in the project root. The file is created automatically on first run.

Each task has the following structure:

```json
{
  "1": {
    "name": "Buy groceries",
    "description": "Rice, pasta, soda",
    "completed": false,
    "createdAt": "2026-04-25T12:00:00.000Z",
    "completedAt": null
  }
}
```