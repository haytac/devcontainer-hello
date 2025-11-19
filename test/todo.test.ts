import * as assert from 'assert';
import * as fs from 'fs';
import * as path from 'path';
import todo = require('../lib/todo');

const testFile = path.join(__dirname, 'tmp-todos.json');

describe('todo module', function() {
  beforeEach(() => { try { fs.unlinkSync(testFile); } catch (e) {} });
  after(() => { try { fs.unlinkSync(testFile); } catch (e) {} });

  it('adds and lists todos', function() {
    todo.addTodo('Test item 1', testFile);
    const items = todo.listTodos(testFile);
    assert.strictEqual(items.length, 1);
    assert.strictEqual(items[0].text, 'Test item 1');
  });

  it('marks todo done', function() {
    todo.addTodo('Task to complete', testFile);
    todo.markDone('1', testFile);
    const items = todo.listTodos(testFile);
    assert.strictEqual(items[0].done, true);
  });

  it('removes todo', function() {
    todo.addTodo('To remove', testFile);
    const removed = todo.removeTodo('1', testFile);
    const items = todo.listTodos(testFile);
    assert.strictEqual(removed.text, 'To remove');
    assert.strictEqual(items.length, 0);
  });
});
