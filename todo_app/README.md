# To-Do List App

A simple command-line to-do list written in plain Python (no extra libraries needed).

## Features

- Add tasks with a priority (low, medium or high)
- Show all tasks or only pending ones (high priority first)
- Mark tasks as done or not done
- Edit a task's title or priority
- Delete a task, or clear all completed tasks at once
- Tasks are saved automatically to `todos.json`, so they are still there next time

## How to run

```bash
cd todo_app
python todo.py
```

Then pick an option from the menu:

```
========== TO-DO LIST ==========
  1. Show all tasks
  2. Show pending tasks
  3. Add a task
  4. Mark a task as done
  5. Mark a task as not done
  6. Edit a task
  7. Delete a task
  8. Clear completed tasks
  0. Exit
================================
```

Example list:

```
  [ ]   2. Finish maths homework  (high)
  [ ]   1. Buy notebook  (medium)
  [x]   3. Read chapter 4  (low)

  1 of 3 tasks done.
```

## How to run the tests

```bash
cd todo_app
python -m unittest test_todo.py
```
