#!/usr/bin/env node
const readline = require('readline');
const todo = require('./lib/todo');
const kleur = require('kleur');

function printList(file) {
  const items = todo.listTodos(file);
  if (!items.length) return console.log(kleur.dim('No todos. Add one with `todo add "Buy milk"`.'));
  items.forEach(t => {
    const status = t.done ? kleur.green('[x]') : kleur.yellow('[ ]');
    const id = kleur.cyan(String(t.id) + '.');
    const text = t.done ? kleur.dim(t.text) : t.text;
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
    if (val) { i++; fileOpt = val; continue; }
  }
  if (a.startsWith('--file=')) { fileOpt = a.split('=')[1]; continue; }
  if (a === '--yes' || a === '-y') { assumeYes = true; continue; }
  if (!cmd && !a.startsWith('-')) { cmd = a; continue; }
  args.push(a);
}

async function confirm(prompt) {
  if (assumeYes) return true;
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(prompt + ' (y/N) ', ans => { rl.close(); resolve(/^y(es)?$/i.test(ans)); });
  });
}

async function main() {
  switch ((cmd || '').toLowerCase()) {
    case 'add':
      try {
        todo.addTodo(args.join(' ').trim().replace(/^\"|\"$/g, ''), fileOpt);
        console.log(kleur.green('Added:'), kleur.bold(args.join(' ').trim()));
      } catch (e) { console.error(kleur.red(e.message)); }
      break;
    case 'list':
      printList(fileOpt);
      break;
    case 'done':
      try {
        const item = todo.markDone(args[0], fileOpt);
        console.log(kleur.green('Marked done:'), kleur.bold(item.text));
      } catch (e) { console.error(kleur.red(e.message)); }
      break;
    case 'rm':
    case 'remove':
      try {
        if (await confirm('Remove todo ' + args[0] + '?')) {
          const removed = todo.removeTodo(args[0], fileOpt);
          console.log(kleur.magenta('Removed:'), removed.text);
        } else console.log(kleur.dim('Aborted.'));
      } catch (e) { console.error(e.message); }
      break;
    case 'clear':
      try {
        if (await confirm('Clear ALL todos?')) {
          todo.clearTodos(fileOpt);
          console.log(kleur.red('All todos cleared.'));
        } else console.log(kleur.dim('Aborted.'));
      } catch (e) { console.error(e.message); }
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

module.exports = todo;

