"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const os = __importStar(require("os"));
function resolveDataFile(file) {
    if (file)
        return path.isAbsolute(file) ? file : path.join(process.cwd(), file);
    return path.join(os.homedir(), '.todo-cli.json');
}
function loadTodos(file) {
    const DATA_FILE = resolveDataFile(file);
    try {
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(raw);
    }
    catch (e) {
        return [];
    }
}
function saveTodos(todos, file) {
    const DATA_FILE = resolveDataFile(file);
    try {
        const dir = path.dirname(DATA_FILE);
        if (!fs.existsSync(dir))
            fs.mkdirSync(dir, { recursive: true });
    }
    catch (e) { }
    fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), { mode: 0o600 });
}
function addTodo(text, file) {
    if (!text)
        throw new Error('No todo text provided');
    const todos = loadTodos(file);
    todos.push({ text, done: false, createdAt: new Date().toISOString() });
    saveTodos(todos, file);
    return { added: text };
}
function listTodos(file) {
    const todos = loadTodos(file);
    return todos.map((t, i) => ({ id: i + 1, text: t.text, done: !!t.done }));
}
function markDone(idx, file) {
    const todos = loadTodos(file);
    const i = Number(idx) - 1;
    if (!todos[i])
        throw new Error('Invalid todo id');
    todos[i].done = true;
    saveTodos(todos, file);
    return todos[i];
}
function removeTodo(idx, file) {
    const todos = loadTodos(file);
    const i = Number(idx) - 1;
    if (!todos[i])
        throw new Error('Invalid todo id');
    const removed = todos.splice(i, 1)[0];
    saveTodos(todos, file);
    return removed;
}
function clearTodos(file) {
    saveTodos([], file);
    return true;
}
module.exports = {
    resolveDataFile,
    loadTodos,
    saveTodos,
    addTodo,
    listTodos,
    markDone,
    removeTodo,
    clearTodos,
};
