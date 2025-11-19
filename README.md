# Hello Dev Container

This repository contains a simple Node.js "Hello World" app and a VS Code Dev Container configuration.

Quickstart

- Open this folder in VS Code.
- Use "Remote-Containers: Reopen in Container" to open the workspace inside the dev container.
- After the container builds, a `postCreateCommand` runs `npm install` for you.
- Start the app in the container terminal:

```bash
npm start
```markdown
# Todo CLI (simple)

This repository now contains a minimal CLI todo app written in Node.js.

Install locally and run via `npm` or link globally:

```bash
npm install
npm run todo -- list
# or (for local development) from this repo root:
npm run todo -- add "Buy milk"
```

To install globally so `todo` is available system-wide:

```bash
npm link
todo add "Read book"
todo list
```

Commands:

- `todo add "task"` — add a new todo
- `todo list` — list todos
- `todo done <id>` — mark todo number `<id>` done
- `todo rm <id>` — remove todo number `<id>`
- `todo clear` — remove all todos

Options:

- `--file <path>` or `-f <path>` — store todos in a project-local file instead of `~/.todo-cli.json`. If a relative path is provided it is resolved from the current working directory.

Todos are stored in your home directory at `~/.todo-cli.json`.

Examples:

```bash
todo add "Buy milk"
todo list
todo done 1
```

todo --file ./todos.json add "Local task"
todo --file ./todos.json list

# or with short flag
# or with short flag
todo -f ./todos.json add "Another local task"
```

The CLI prints colored output when your terminal supports ANSI colors:

- done items are shown in green (with dimmed text)
- pending items are shown with a yellow marker
- ids are shown in cyan

If you prefer no colors, pipe through `cat` or set your terminal to disable colors.

```
```
```
