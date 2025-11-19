#!/usr/bin/env node
import * as readline from 'readline';
import todo = require('./lib/todo');
import kleur from 'kleur';

function printList(file?: string): void {
  const items = todo.listTodos(file);
  if (!items.length) return console.log(kleur.dim('No todos. Add one with `todo add "Buy milk"`.'));
  items.forEach(t => {
    const status = t.done ? kleur.green('[x]') : kleur.yellow('[ ]');
    const id = kleur.cyan(String(t.id) + '.');
    const text = t.done ? kleur.dim(t.text) : t.text;
    console.log(`${id} ${status} ${text}`);
  });
}

function help(): void {
  console.log('Usage:');
  console.log('  todo add "task"    Add a new todo');
  console.log('  todo list            List todos');
  console.log('  todo done <id>       Mark todo <id> done');
  console.log('  todo rm <id>         Remove todo <id>');
  console.log('  todo clear           Remove all todos');
  console.log('  Options: --file <path> | -f <path>, --yes | -y to skip confirmations');
}

// Simple arg/option parser: supports `--file <path>` or `--file=<path>` or `-f <path>` and `--yes`/`-y`
const argv: string[] = process.argv.slice(2);
let cmd: string | undefined;
let args: string[] = [];
let fileOpt: string | null = null;
let assumeYes = false;
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--file' || a === '-f') {
    const val = argv[i + 1];
    if (val) { i++; fileOpt = val; continue; }
  }
  if (a.startsWith('--file=')) { fileOpt = a.split('=')[1]; continue; }
  if (a === '--yes' || a === '-y') { assumeYes = true; continue; }
  if (!cmd && !a.startsWith('-')) { cmd = a; continue; }
  args.push(a);
}

async function confirm(prompt: string): Promise<boolean> {
  if (assumeYes) return true;
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(prompt + ' (y/N) ', ans => { rl.close(); resolve(/^y(es)?$/i.test(ans || '')); });
  });
}

async function main(): Promise<void> {
  switch ((cmd || '').toLowerCase()) {
    case 'add':
      try {
        todo.addTodo(args.join(' ').trim().replace(/^\"|\"$/g, ''), fileOpt || undefined);
        console.log(kleur.green('Added:'), kleur.bold(args.join(' ').trim()));
      } catch (e: any) { console.error(kleur.red(e.message)); }
      break;
    case 'list':
      printList(fileOpt || undefined);
      break;
    case 'done':
      try {
        const item = todo.markDone(args[0], fileOpt || undefined);
        console.log(kleur.green('Marked done:'), kleur.bold(item.text));
      } catch (e: any) { console.error(kleur.red(e.message)); }
      break;
    case 'rm':
    case 'remove':
      try {
        if (await confirm('Remove todo ' + args[0] + '?')) {
          const removed = todo.removeTodo(args[0], fileOpt || undefined);
          console.log(kleur.magenta('Removed:'), removed.text);
        } else console.log(kleur.dim('Aborted.'));
      } catch (e: any) { console.error(e.message); }
      break;
    case 'clear':
      try {
        if (await confirm('Clear ALL todos?')) {
          todo.clearTodos(fileOpt || undefined);
          console.log(kleur.red('All todos cleared.'));
        } else console.log(kleur.dim('Aborted.'));
      } catch (e: any) { console.error(e.message); }
      break;
    case 'help':
    case undefined:
      help();
      break;
    default:
      console.log('Unknown command:', cmd);
      help();
  }
}

if (require.main === module) main();

export = todo;


