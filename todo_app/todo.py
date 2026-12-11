"""
To-Do List App
==============

A simple command-line to-do list written in plain Python.
Your tasks are saved in a file called "todos.json" so they are
still there the next time you run the program.

Run it with:
    python todo.py
"""

import json
import os
from datetime import date

# The file where tasks are stored (kept next to this script).
DATA_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "todos.json")

PRIORITIES = ["low", "medium", "high"]


# ---------------------------------------------------------------------------
# Saving and loading
# ---------------------------------------------------------------------------

def load_tasks(path=DATA_FILE):
    """Read the list of tasks from the JSON file.

    Returns an empty list if the file does not exist yet or is damaged.
    """
    if not os.path.exists(path):
        return []
    try:
        with open(path, "r", encoding="utf-8") as file:
            tasks = json.load(file)
    except (json.JSONDecodeError, OSError):
        print("Warning: could not read the saved tasks, starting with an empty list.")
        return []
    if not isinstance(tasks, list):
        return []
    return tasks


def save_tasks(tasks, path=DATA_FILE):
    """Write the list of tasks to the JSON file."""
    with open(path, "w", encoding="utf-8") as file:
        json.dump(tasks, file, indent=2)


# ---------------------------------------------------------------------------
# Working with tasks
# Each task is a dictionary like:
#   {"id": 1, "title": "Finish homework", "priority": "high",
#    "done": False, "created": "2026-12-11"}
# ---------------------------------------------------------------------------

def next_id(tasks):
    """Return a new id that is one more than the biggest id in use."""
    if not tasks:
        return 1
    return max(task["id"] for task in tasks) + 1


def add_task(tasks, title, priority="medium"):
    """Add a new task and return it."""
    title = title.strip()
    if not title:
        raise ValueError("Task title cannot be empty.")
    if priority not in PRIORITIES:
        raise ValueError("Priority must be low, medium or high.")
    task = {
        "id": next_id(tasks),
        "title": title,
        "priority": priority,
        "done": False,
        "created": date.today().isoformat(),
    }
    tasks.append(task)
    return task


def find_task(tasks, task_id):
    """Return the task with the given id, or None if there is no such task."""
    for task in tasks:
        if task["id"] == task_id:
            return task
    return None


def mark_done(tasks, task_id, done=True):
    """Mark a task as done (or not done). Returns True if the task was found."""
    task = find_task(tasks, task_id)
    if task is None:
        return False
    task["done"] = done
    return True


def edit_task(tasks, task_id, new_title=None, new_priority=None):
    """Change a task's title and/or priority. Returns True if the task was found."""
    task = find_task(tasks, task_id)
    if task is None:
        return False
    if new_title is not None:
        new_title = new_title.strip()
        if not new_title:
            raise ValueError("Task title cannot be empty.")
        task["title"] = new_title
    if new_priority is not None:
        if new_priority not in PRIORITIES:
            raise ValueError("Priority must be low, medium or high.")
        task["priority"] = new_priority
    return True


def delete_task(tasks, task_id):
    """Remove a task. Returns True if the task was found and removed."""
    task = find_task(tasks, task_id)
    if task is None:
        return False
    tasks.remove(task)
    return True


def clear_completed(tasks):
    """Remove every finished task. Returns how many were removed."""
    before = len(tasks)
    tasks[:] = [task for task in tasks if not task["done"]]
    return before - len(tasks)


def filter_tasks(tasks, show="all"):
    """Return tasks to display: "all", "pending" or "done".

    Pending tasks come first, then they are sorted by priority (high first).
    """
    if show == "pending":
        chosen = [task for task in tasks if not task["done"]]
    elif show == "done":
        chosen = [task for task in tasks if task["done"]]
    else:
        chosen = list(tasks)
    return sorted(
        chosen,
        key=lambda task: (task["done"], -PRIORITIES.index(task["priority"]), task["id"]),
    )


# ---------------------------------------------------------------------------
# Showing things on the screen
# ---------------------------------------------------------------------------

def format_task(task):
    """Turn one task into a line of text, e.g. '[x]  3. Buy milk  (low)'."""
    box = "[x]" if task["done"] else "[ ]"
    return f"{box} {task['id']:>3}. {task['title']}  ({task['priority']})"


def show_tasks(tasks, show="all"):
    chosen = filter_tasks(tasks, show)
    print()
    if not chosen:
        print("  No tasks to show.")
    else:
        for task in chosen:
            print("  " + format_task(task))
    done_count = sum(1 for task in tasks if task["done"])
    print(f"\n  {done_count} of {len(tasks)} tasks done.")


# ---------------------------------------------------------------------------
# Asking the user for input
# ---------------------------------------------------------------------------

def ask_id(prompt="Task number: "):
    """Ask for a task number. Returns an int, or None if the input is not a number."""
    text = input(prompt).strip()
    if not text.isdigit():
        print("Please type a number.")
        return None
    return int(text)


def ask_priority(default="medium"):
    """Ask for a priority. Pressing Enter keeps the default."""
    while True:
        text = input(f"Priority (low/medium/high) [{default}]: ").strip().lower()
        if text == "":
            return default
        if text in PRIORITIES:
            return text
        # Allow shortcuts: l, m, h
        for p in PRIORITIES:
            if p.startswith(text):
                return p
        print("Please type low, medium or high.")


MENU = """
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
================================"""


def main():
    tasks = load_tasks()
    print("Welcome to your To-Do List!")

    while True:
        print(MENU)
        choice = input("Choose an option: ").strip()

        if choice == "1":
            show_tasks(tasks, "all")

        elif choice == "2":
            show_tasks(tasks, "pending")

        elif choice == "3":
            title = input("What do you need to do? ")
            priority = ask_priority()
            try:
                task = add_task(tasks, title, priority)
            except ValueError as error:
                print(error)
            else:
                save_tasks(tasks)
                print(f"Added task {task['id']}: {task['title']}")

        elif choice in ("4", "5"):
            task_id = ask_id()
            if task_id is not None:
                if mark_done(tasks, task_id, done=(choice == "4")):
                    save_tasks(tasks)
                    print("Done! Task updated.")
                else:
                    print("No task with that number.")

        elif choice == "6":
            task_id = ask_id()
            if task_id is None:
                continue
            task = find_task(tasks, task_id)
            if task is None:
                print("No task with that number.")
                continue
            print(f"Current title: {task['title']}")
            new_title = input("New title (press Enter to keep it): ")
            new_priority = ask_priority(default=task["priority"])
            try:
                edit_task(tasks, task_id, new_title or None, new_priority)
            except ValueError as error:
                print(error)
            else:
                save_tasks(tasks)
                print("Task updated.")

        elif choice == "7":
            task_id = ask_id()
            if task_id is not None:
                task = find_task(tasks, task_id)
                if task is None:
                    print("No task with that number.")
                else:
                    sure = input(f"Delete '{task['title']}'? (y/n): ").strip().lower()
                    if sure == "y":
                        delete_task(tasks, task_id)
                        save_tasks(tasks)
                        print("Task deleted.")

        elif choice == "8":
            removed = clear_completed(tasks)
            save_tasks(tasks)
            print(f"Removed {removed} completed task(s).")

        elif choice == "0":
            print("Goodbye!")
            break

        else:
            print("That is not a valid option, please try again.")


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        print("\nGoodbye!")
