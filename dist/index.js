#!/usr/bin/env node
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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
const readline = __importStar(require("readline"));
const todo = require("./lib/todo");
const kleur_1 = __importDefault(require("kleur"));
function printList(file) {
    const items = todo.listTodos(file);
    if (!items.length)
        return console.log(kleur_1.default.dim('No todos. Add one with `todo add "Buy milk"`.'));
    items.forEach(t => {
        const status = t.done ? kleur_1.default.green('[x]') : kleur_1.default.yellow('[ ]');
        const id = kleur_1.default.cyan(String(t.id) + '.');
        const text = t.done ? kleur_1.default.dim(t.text) : t.text;
        console.log(`${id} ${status} ${text}`);
    });
}
function help() {
    console.log('Usage:');
    console.log('  todo add "task"    Add a new todo');
    console.log('  todo list            List todos');
    console.log('  todo done <id>       Mark todo <id> done');
    console.log('  todo rm <id>         Remove todo <id>');
    console.log('  todo clear           Remove all todos');
    console.log('  Options: --file <path> | -f <path>, --yes | -y to skip confirmations');
}
// Simple arg/option parser: supports `--file <path>` or `--file=<path>` or `-f <path>` and `--yes`/`-y`
const argv = process.argv.slice(2);
let cmd;
let args = [];
let fileOpt = null;
let assumeYes = false;
for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--file' || a === '-f') {
        const val = argv[i + 1];
        if (val) {
            i++;
            fileOpt = val;
            continue;
        }
    }
    if (a.startsWith('--file=')) {
        fileOpt = a.split('=')[1];
        continue;
    }
    if (a === '--yes' || a === '-y') {
        assumeYes = true;
        continue;
    }
    if (!cmd && !a.startsWith('-')) {
        cmd = a;
        continue;
    }
    args.push(a);
}
function confirm(prompt) {
    return __awaiter(this, void 0, void 0, function* () {
        if (assumeYes)
            return true;
        return new Promise(resolve => {
            const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
            rl.question(prompt + ' (y/N) ', ans => { rl.close(); resolve(/^y(es)?$/i.test(ans || '')); });
        });
    });
}
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        switch ((cmd || '').toLowerCase()) {
            case 'add':
                try {
                    todo.addTodo(args.join(' ').trim().replace(/^\"|\"$/g, ''), fileOpt || undefined);
                    console.log(kleur_1.default.green('Added:'), kleur_1.default.bold(args.join(' ').trim()));
                }
                catch (e) {
                    console.error(kleur_1.default.red(e.message));
                }
                break;
            case 'list':
                printList(fileOpt || undefined);
                break;
            case 'done':
                try {
                    const item = todo.markDone(args[0], fileOpt || undefined);
                    console.log(kleur_1.default.green('Marked done:'), kleur_1.default.bold(item.text));
                }
                catch (e) {
                    console.error(kleur_1.default.red(e.message));
                }
                break;
            case 'rm':
            case 'remove':
                try {
                    if (yield confirm('Remove todo ' + args[0] + '?')) {
                        const removed = todo.removeTodo(args[0], fileOpt || undefined);
                        console.log(kleur_1.default.magenta('Removed:'), removed.text);
                    }
                    else
                        console.log(kleur_1.default.dim('Aborted.'));
                }
                catch (e) {
                    console.error(e.message);
                }
                break;
            case 'clear':
                try {
                    if (yield confirm('Clear ALL todos?')) {
                        todo.clearTodos(fileOpt || undefined);
                        console.log(kleur_1.default.red('All todos cleared.'));
                    }
                    else
                        console.log(kleur_1.default.dim('Aborted.'));
                }
                catch (e) {
                    console.error(e.message);
                }
                break;
            case 'help':
            case undefined:
                help();
                break;
            default:
                console.log('Unknown command:', cmd);
                help();
        }
    });
}
if (require.main === module)
    main();
module.exports = todo;
