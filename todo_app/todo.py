"""
To-Do List App
==============

A command-line to-do list written in plain Python (no extra libraries).
Your tasks are saved in "todos.json" next to this file, so they are
still there the next time you run the program.

Run it with:
    python todo.py

This file is the menu: it asks questions and prints answers.
All the real work on tasks is done by tasks.py.
"""

import os
import sys
from datetime import date

import tasks as core

DATA_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "todos.json")


# ===========================================================================
# Colours
# ===========================================================================

if os.name == "nt":
    os.system("")  # this turns on colours in the Windows terminal

# Colours are switched off when the output is not a real terminal,
# or if you set the NO_COLOR environment variable.
USE_COLOR = sys.stdout.isatty() and "NO_COLOR" not in os.environ

STYLES = {"bold": "1", "dim": "2", "red": "31", "green": "32", "yellow": "33",
          "blue": "34", "magenta": "35", "cyan": "36", "grey": "90"}


def paint(text, *styles):
    """Return text wrapped in terminal colour codes, e.g. paint("Hi", "red")."""
    if not USE_COLOR or not styles:
        return text
    codes = ";".join(STYLES[style] for style in styles)
    return f"\033[{codes}m{text}\033[0m"


PRIORITY_COLORS = {"high": "red", "medium": "yellow", "low": "grey"}


# ===========================================================================
# Showing tasks
# ===========================================================================

def nice_date(iso_text):
    """'2026-12-14' -> 'Mon 14 Dec 2026'"""
    day = date.fromisoformat(iso_text)
    return f"{day.strftime('%a')} {day.day} {day.strftime('%b %Y')}"


def format_task(task, today=None):
    """Turn one task into a single line of text."""
    today = today or date.today()
    if task["done"]:
        line = f"{paint('[x]', 'green')} {task['id']:>3}. {paint(task['title'], 'dim')}"
    else:
        line = f"[ ] {task['id']:>3}. {task['title']}"

    extras = []
    if not task["done"]:
        extras.append(paint(task["priority"], PRIORITY_COLORS[task["priority"]]))
    if task["category"]:
        extras.append(paint("#" + task["category"], "cyan"))
    if task["due"] and not task["done"]:
        due_text = "due " + core.describe_due(task["due"], today)
        if core.is_overdue(task, today):
            due_text = paint(due_text, "red", "bold")
        elif core.is_due_today(task, today):
            due_text = paint(due_text, "yellow", "bold")
        else:
            due_text = paint(due_text, "blue")
        extras.append(due_text)
    done_steps, total_steps = core.subtask_progress(task)
    if total_steps:
        extras.append(f"{done_steps}/{total_steps} steps")
    if task["repeat"] != "none":
        extras.append(paint("repeats " + task["repeat"], "magenta"))
    if task["notes"]:
        extras.append(paint("+note", "grey"))

    return line + ("   " + "  ".join(extras) if extras else "")


def show_tasks(app, chosen, heading):
    """Print a heading and a sorted list of tasks."""
    print()
    print(paint(heading, "bold"))
    if not chosen:
        print("  Nothing here.")
        return
    for task in core.sort_tasks(chosen, app["settings"]["sort"]):
        print("  " + format_task(task))
    print(paint(f"\n  {len(chosen)} task(s), sorted by {app['settings']['sort']}.", "grey"))


def show_steps(task):
    if not task["subtasks"]:
        print("  No steps yet.")
    for number, step in enumerate(task["subtasks"], start=1):
        box = paint("[x]", "green") if step["done"] else "[ ]"
        print(f"    {box} {number}. {step['title']}")


def show_details(task):
    print()
    print(paint(f"Task {task['id']}: {task['title']}", "bold"))
    if task["done"]:
        status = paint("Done", "green")
        if task["completed"]:
            status += f" on {nice_date(task['completed'])}"
    else:
        status = "To do"
    due = "-"
    if task["due"]:
        due = nice_date(task["due"])
        if not task["done"]:
            due += f" ({core.describe_due(task['due'])})"
    rows = [
        ("Status", status),
        ("Priority", task["priority"]),
        ("Category", task["category"] or "-"),
        ("Due", due),
        ("Repeats", task["repeat"]),
        ("Created", nice_date(task["created"])),
    ]
    for label, value in rows:
        print(f"  {label:<9} {value}")
    if task["notes"]:
        print("  Notes:")
        for line in task["notes"].splitlines():
            print("    " + line)
    done_steps, total_steps = core.subtask_progress(task)
    print(f"  Steps ({done_steps}/{total_steps} done):")
    show_steps(task)


def progress_bar(percent, width=20):
    filled = round(width * percent / 100)
    return "[" + paint("#" * filled, "green") + "-" * (width - filled) + f"] {percent}%"


# ===========================================================================
# Asking the user for things
# ===========================================================================

def ask(prompt):
    return input(prompt).strip()


def ask_yes_no(prompt):
    return ask(prompt + " (y/n): ").lower() in ("y", "yes")


def ask_choice(prompt, choices, default):
    """Ask for one of the choices. Enter keeps the default; first letters work too."""
    while True:
        text = ask(f"{prompt} ({'/'.join(choices)}) [{default}]: ").lower()
        if not text:
            return default
        for choice in choices:
            if choice.startswith(text):
                return choice
        print("Please type one of: " + ", ".join(choices))


def ask_date(prompt, empty_value=None):
    """Ask for a date. Enter gives empty_value; 'none' gives no date."""
    while True:
        text = ask(prompt)
        if not text:
            return empty_value
        if text.lower() in ("none", "no", "-"):
            return None
        try:
            return core.parse_date(text)
        except ValueError as error:
            print(error)


def ask_category(app, prompt, current=""):
    """Ask for a category. Reuses the spelling of a category that already exists."""
    existing = core.list_categories(app["tasks"])
    if existing:
        print("  Your categories: " + ", ".join(existing))
    text = ask(prompt)
    if not text:
        return current
    if text.lower() in ("none", "-"):
        return ""
    for name in existing:
        if name.lower() == text.lower():
            return name
    return text


def ask_task(app, prompt="Task number: "):
    """Ask for one task number. Returns the task, or None."""
    text = ask(prompt)
    if not text.isdigit():
        print("Please type a task number.")
        return None
    task = core.find_task(app["tasks"], int(text))
    if task is None:
        print(f"There is no task {text}.")
    return task


def ask_tasks(app, prompt):
    """Ask for one or more task numbers (e.g. 3 or 1,4 or 2-5). Returns a list of tasks."""
    try:
        ids = core.parse_ids(ask(prompt))
    except ValueError as error:
        print(error)
        return []
    found = []
    for task_id in ids:
        task = core.find_task(app["tasks"], task_id)
        if task is None:
            print(f"There is no task {task_id}.")
        else:
            found.append(task)
    return found


# ===========================================================================
# Saving and undo
# ===========================================================================

def save(app):
    core.save_data(app["tasks"], app["settings"], app["path"])


def before_change(app):
    """Call this just before changing tasks, so the change can be undone."""
    core.remember(app["history"], app["tasks"])


# ===========================================================================
# Menu actions - one function for each menu option
# ===========================================================================

def action_show_pending(app):
    show_tasks(app, core.select_tasks(app["tasks"], "pending"), "Tasks to do")


def action_show_today(app):
    show_tasks(app, core.select_tasks(app["tasks"], "today"), "Due today and overdue")


def action_show_upcoming(app):
    show_tasks(app, core.select_tasks(app["tasks"], "upcoming"), "Due in the next 7 days")


def action_show_all(app):
    show_tasks(app, core.select_tasks(app["tasks"], "all"), "All tasks")


def action_show_done(app):
    show_tasks(app, core.select_tasks(app["tasks"], "done"), "Finished tasks")


def action_show_category(app):
    categories = core.list_categories(app["tasks"])
    if not categories:
        print("You have no categories yet. Give a task a category when you add or edit it.")
        return
    print()
    for name, count in categories.items():
        print(f"  #{name}  ({count} to do)")
    name = ask_category(app, "Which category? ")
    if not name:
        return
    chosen = core.select_tasks(app["tasks"], "all", category=name)
    show_tasks(app, chosen, f"Category: {name}")


def action_search(app):
    query = ask("Search for: ")
    if query:
        chosen = core.select_tasks(app["tasks"], "all", query=query)
        show_tasks(app, chosen, f"Tasks matching '{query}'")


def action_details(app):
    task = ask_task(app)
    if task:
        show_details(task)


def action_add(app):
    title = ask("What do you need to do? ")
    if not title:
        print("Nothing added.")
        return
    print(paint("Press Enter to skip any question.", "grey"))
    due = ask_date("Due date (e.g. today, tomorrow, +3, fri, 25-12-2026): ")
    priority = ask_choice("Priority", core.PRIORITIES, "medium")
    category = ask_category(app, "Category (e.g. School, Home): ")
    repeat = ask_choice("Repeat", core.REPEATS, "none")
    notes = ask("Notes: ")
    before_change(app)
    task = core.add_task(app["tasks"], title, priority, due, category, notes, repeat)
    save(app)
    print(paint(f"Added task {task['id']}: {task['title']}", "green"))
    print(paint("Tip: use 'Steps' to split it into smaller steps.", "grey"))


def action_done(app):
    chosen = []
    for task in ask_tasks(app, "Which task(s) are done? (e.g. 3 or 1,4 or 2-5): "):
        if task["done"]:
            print(f"Task {task['id']} is already done.")
        else:
            chosen.append(task)
    if not chosen:
        return
    before_change(app)
    for task in chosen:
        _, next_task = core.complete_task(app["tasks"], task["id"])
        print(paint(f"  Done: {task['title']}", "green"))
        if next_task:
            when = core.describe_due(next_task["due"])
            print(f"  It repeats, so task {next_task['id']} is now due {when}.")
    save(app)
    left = len(core.select_tasks(app["tasks"], "pending"))
    print("Well done! " + ("Nothing left to do." if left == 0 else f"{left} task(s) left."))


def action_not_done(app):
    chosen = []
    for task in ask_tasks(app, "Which task(s) are not done after all? "):
        if task["done"]:
            chosen.append(task)
        else:
            print(f"Task {task['id']} is not done yet.")
    if not chosen:
        return
    before_change(app)
    for task in chosen:
        core.reopen_task(app["tasks"], task["id"])
        print(f"  Back on the list: {task['title']}")
    save(app)


def action_edit(app):
    task = ask_task(app)
    if not task:
        return
    print(paint("Press Enter to keep the current value. Type 'none' to clear a field.", "grey"))
    title = ask(f"Title [{task['title']}]: ") or task["title"]
    current_due = date.fromisoformat(task["due"]) if task["due"] else None
    due = ask_date(f"Due date [{task['due'] or 'none'}]: ", current_due)
    priority = ask_choice("Priority", core.PRIORITIES, task["priority"])
    category = ask_category(app, f"Category [{task['category'] or 'none'}]: ", task["category"])
    repeat = ask_choice("Repeat", core.REPEATS, task["repeat"])
    notes = ask(f"Notes [{task['notes'] or 'none'}]: ")
    if not notes:
        notes = task["notes"]
    elif notes.lower() == "none":
        notes = ""
    before_change(app)
    core.edit_task(app["tasks"], task["id"], {
        "title": title, "due": due, "priority": priority,
        "category": category, "repeat": repeat, "notes": notes,
    })
    save(app)
    print(paint("Task updated.", "green"))


def action_steps(app):
    task = ask_task(app)
    if not task:
        return
    while True:
        print()
        print(paint(f"Steps for task {task['id']}: {task['title']}", "bold"))
        show_steps(task)
        print(paint("  a = add a step   3 = tick/untick step 3   d3 = delete step 3   Enter = back", "grey"))
        choice = ask("> ").lower()
        try:
            if not choice:
                return
            if choice == "a":
                title = ask("New step: ")
                if title:
                    before_change(app)
                    core.add_subtask(task, title)
            elif choice.isdigit():
                core.get_subtask(task, int(choice))  # check it exists first
                before_change(app)
                core.toggle_subtask(task, int(choice))
            elif choice.startswith("d") and choice[1:].strip().isdigit():
                number = int(choice[1:])
                core.get_subtask(task, number)
                before_change(app)
                core.delete_subtask(task, number)
            else:
                print("I didn't understand that.")
                continue
            save(app)
        except ValueError as error:
            print(error)


def action_delete(app):
    chosen = ask_tasks(app, "Which task(s) should be deleted? ")
    if not chosen:
        return
    for task in chosen:
        print("  " + format_task(task))
    if ask_yes_no(f"Delete {len(chosen)} task(s)?"):
        before_change(app)
        for task in chosen:
            core.delete_task(app["tasks"], task["id"])
        save(app)
        print("Deleted. (Changed your mind? Use Undo.)")


def action_clear_done(app):
    count = len(core.select_tasks(app["tasks"], "done"))
    if count == 0:
        print("There are no finished tasks to clear.")
        return
    if ask_yes_no(f"Remove all {count} finished task(s)?"):
        before_change(app)
        core.clear_completed(app["tasks"])
        save(app)
        print(f"Removed {count} finished task(s).")


def action_undo(app):
    if core.undo(app["history"], app["tasks"]):
        save(app)
        print(paint("Undid your last change.", "green"))
    else:
        print("There is nothing to undo.")


def action_statistics(app):
    stats = core.statistics(app["tasks"])
    print()
    print(paint("Your progress", "bold"))
    print("  " + progress_bar(stats["percent_done"]))
    print(f"  Total tasks:      {stats['total']}")
    print(f"  Done:             {stats['done']}")
    print(f"  Still to do:      {stats['pending']}")
    print(f"  Overdue:          {paint(str(stats['overdue']), 'red') if stats['overdue'] else 0}")
    print(f"  Due today:        {stats['due_today']}")
    print(f"  Finished in the last 7 days: {stats['finished_this_week']}")
    by_priority = ", ".join(f"{name} {count}" for name, count in reversed(stats["pending_by_priority"].items()))
    print(f"  To do by priority: {by_priority}")
    if stats["pending_by_category"]:
        by_category = ", ".join(f"#{name} {count}" for name, count in stats["pending_by_category"].items())
        print(f"  To do by category: {by_category}")


def action_sort(app):
    print("  smart    = by due date (overdue first), then priority")
    print("  due      = by due date only")
    print("  priority = high priority first")
    print("  created  = oldest first")
    print("  title    = A to Z")
    app["settings"]["sort"] = ask_choice("Sort by", core.SORT_MODES, app["settings"]["sort"])
    save(app)
    print(f"Lists are now sorted by {app['settings']['sort']}.")


def action_export(app):
    kind = ask_choice("Export as", ["csv", "text"], "csv")
    name = "todos_export.csv" if kind == "csv" else "todos_export.txt"
    path = os.path.join(os.path.dirname(app["path"]), name)
    if kind == "csv":
        core.export_csv(app["tasks"], path)
    else:
        core.export_text(app["tasks"], path)
    print(paint(f"Saved {len(app['tasks'])} task(s) to {path}", "green"))


# ===========================================================================
# The main menu
# ===========================================================================

# (key, label, function). A row with no key is a section heading.
MENU = [
    (None, "SEE YOUR TASKS", None),
    ("1", "Tasks to do", action_show_pending),
    ("2", "Due today and overdue", action_show_today),
    ("3", "Due in the next 7 days", action_show_upcoming),
    ("4", "All tasks", action_show_all),
    ("5", "Finished tasks", action_show_done),
    ("6", "Tasks in a category", action_show_category),
    ("7", "Search", action_search),
    ("8", "Task details", action_details),
    (None, "CHANGE YOUR TASKS", None),
    ("9", "Add a task", action_add),
    ("10", "Mark task(s) as done", action_done),
    ("11", "Mark task(s) as not done", action_not_done),
    ("12", "Edit a task", action_edit),
    ("13", "Steps (checklist inside a task)", action_steps),
    ("14", "Delete task(s)", action_delete),
    ("15", "Clear finished tasks", action_clear_done),
    ("16", "Undo last change", action_undo),
    (None, "MORE", None),
    ("17", "Statistics", action_statistics),
    ("18", "Change sort order", action_sort),
    ("19", "Export to CSV or text file", action_export),
    ("0", "Exit", None),
]


def summary_line(app):
    stats = core.statistics(app["tasks"])
    parts = [f"{stats['pending']} to do"]
    if stats["overdue"]:
        parts.append(paint(f"{stats['overdue']} overdue", "red", "bold"))
    if stats["due_today"]:
        parts.append(paint(f"{stats['due_today']} due today", "yellow", "bold"))
    parts.append(f"{stats['done']} done")
    return " | ".join(parts)


def print_menu(app):
    """Print the menu in two columns so it fits on the screen."""
    width = 36
    sections = []  # each section is a list of lines
    for key, label, _ in MENU:
        if key is None:
            sections.append([paint(label.ljust(width), "cyan")])
        elif key != "0":
            sections[-1].append(f"{key:>2}. {label}".ljust(width))

    # Left column: "see" and "more". Right column: "change".
    left = sections[0] + [" " * width] + sections[2]
    right = sections[1]

    print()
    print(paint("=" * 30 + " TO-DO LIST " + "=" * 30, "bold"))
    print("  " + summary_line(app) + "\n")
    for row in range(max(len(left), len(right))):
        left_text = left[row] if row < len(left) else " " * width
        right_text = right[row] if row < len(right) else ""
        print(("  " + left_text + right_text).rstrip())
    print("\n   0. Exit")
    print(paint("=" * 72, "bold"))


def main(path=DATA_FILE):
    tasks, settings, warning = core.load_data(path)
    app = {"tasks": tasks, "settings": settings, "history": [], "path": path}

    print(paint("Welcome to your To-Do List!", "bold"))
    if warning:
        print(paint("Warning: " + warning, "yellow"))
    stats = core.statistics(tasks)
    if stats["overdue"] or stats["due_today"]:
        print("Heads up: " + summary_line(app))
        action_show_today(app)

    actions = {key: function for key, _, function in MENU if function}
    while True:
        print_menu(app)
        choice = ask("Choose an option: ")
        if choice == "0":
            print("Goodbye! Your tasks are saved.")
            return
        action = actions.get(choice)
        if action is None:
            print("That is not an option, please try again.")
            continue
        try:
            action(app)
        except ValueError as error:
            print(paint(str(error), "red"))
        input(paint("\nPress Enter to go back to the menu...", "grey"))


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        print("\nGoodbye! Your tasks are saved.")
