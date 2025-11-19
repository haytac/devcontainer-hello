import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

interface Todo {
  text: string;
  done: boolean;
  createdAt: string;
}

function resolveDataFile(file?: string): string {
  if (file) return path.isAbsolute(file) ? file : path.join(process.cwd(), file);
  return path.join(os.homedir(), '.todo-cli.json');
}

function loadTodos(file?: string): Todo[] {
  const DATA_FILE = resolveDataFile(file);
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

function saveTodos(todos: Todo[], file?: string): void {
  const DATA_FILE = resolveDataFile(file);
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  } catch (e) {}
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), { mode: 0o600 });
}

function addTodo(text: string, file?: string): { added: string } {
  if (!text) throw new Error('No todo text provided');
  const todos = loadTodos(file);
  todos.push({ text, done: false, createdAt: new Date().toISOString() });
  saveTodos(todos, file);
  return { added: text };
}

function listTodos(file?: string): { id: number; text: string; done: boolean }[] {
  const todos = loadTodos(file);
  return todos.map((t, i) => ({ id: i + 1, text: t.text, done: !!t.done }));
}

function markDone(idx: string, file?: string): Todo {
  const todos = loadTodos(file);
  const i = Number(idx) - 1;
  if (!todos[i]) throw new Error('Invalid todo id');
  todos[i].done = true;
  saveTodos(todos, file);
  return todos[i];
}

function removeTodo(idx: string, file?: string): Todo {
  const todos = loadTodos(file);
  const i = Number(idx) - 1;
  if (!todos[i]) throw new Error('Invalid todo id');
  const removed = todos.splice(i, 1)[0];
  saveTodos(todos, file);
  return removed;
}

function clearTodos(file?: string): true {
  saveTodos([], file);
  return true;
}

export = {
  resolveDataFile,
  loadTodos,
  saveTodos,
  addTodo,
  listTodos,
  markDone,
  removeTodo,
  clearTodos,
};
