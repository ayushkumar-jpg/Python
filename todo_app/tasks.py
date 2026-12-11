"""
tasks.py - the "brain" of the To-Do app.

Everything about tasks lives here: creating, editing, finishing,
filtering, sorting, dates, statistics, saving and exporting.

There is no input() or print() in this file. The menu in todo.py does
all the talking to the user, which makes this file easy to test.

Each task is a dictionary like this:

    {
        "id": 3,
        "title": "Finish maths homework",
        "notes": "Exercise 4.2, questions 1 to 10",
        "priority": "high",            # "low", "medium" or "high"
        "category": "School",          # "" means no category
        "due": "2026-12-14",           # None means no due date
        "repeat": "none",              # "none", "daily", "weekly" or "monthly"
        "done": False,
        "created": "2026-12-11",
        "completed": None,             # the date it was finished
        "subtasks": [{"title": "Q1 to Q5", "done": True}],
    }
"""

import calendar
import copy
import csv
import json
import os
from datetime import date, timedelta

PRIORITIES = ["low", "medium", "high"]
REPEATS = ["none", "daily", "weekly", "monthly"]
SORT_MODES = ["smart", "due", "priority", "created", "title"]
WEEKDAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]

UNDO_LIMIT = 20  # how many changes "undo" remembers


# ===========================================================================
# Dates
# ===========================================================================

def parse_date(text, today=None):
    """Turn what the user typed into a date.

    Understands:  today, tomorrow, next week, +3 (three days from now),
    weekday names (fri, friday), 2026-12-25, 25-12-2026, 25/12/2026, 25/12.
    Raises ValueError if the text is not a date.
    """
    today = today or date.today()
    text = text.strip().lower()

    if text in ("today", "tod"):
        return today
    if text in ("tomorrow", "tom", "tmr"):
        return today + timedelta(days=1)
    if text == "next week":
        return today + timedelta(days=7)
    if text.startswith("+") and text[1:].isdigit():
        return today + timedelta(days=int(text[1:]))

    # Weekday names: "fri" or "friday" means the next Friday after today.
    if len(text) >= 3:
        for number, name in enumerate(WEEKDAYS):
            if name.startswith(text):
                days_ahead = (number - today.weekday()) % 7 or 7
                return today + timedelta(days=days_ahead)

    # Numeric dates. Allow "-", "/" or "." between the numbers.
    parts = text.replace("/", "-").replace(".", "-").split("-")
    if all(part.isdigit() for part in parts):
        try:
            if len(parts) == 3 and len(parts[0]) == 4:  # 2026-12-25
                return date(int(parts[0]), int(parts[1]), int(parts[2]))
            if len(parts) == 3:  # 25-12-2026 or 25-12-26
                year = int(parts[2])
                if year < 100:
                    year += 2000
                return date(year, int(parts[1]), int(parts[0]))
            if len(parts) == 2:  # 25-12 -> this year, or next year if already gone
                day, month = int(parts[0]), int(parts[1])
                result = date(today.year, month, day)
                if result < today:
                    result = date(today.year + 1, month, day)
                return result
        except ValueError:
            pass  # e.g. 31-02-2026 is not a real date

    raise ValueError(
        f"I don't understand the date '{text}'. "
        "Try: today, tomorrow, +3, friday or 25-12-2026."
    )


def describe_due(due_text, today=None):
    """Describe a due date in friendly words, e.g. 'tomorrow' or '2 days overdue'."""
    today = today or date.today()
    due = date.fromisoformat(due_text)
    days = (due - today).days
    if days < -1:
        return f"{-days} days overdue"
    if days == -1:
        return "yesterday (overdue)"
    if days == 0:
        return "today"
    if days == 1:
        return "tomorrow"
    if days < 7:
        return due.strftime("%A")  # e.g. "Friday"
    if due.year == today.year:
        return f"{due.day} {due.strftime('%b')}"  # e.g. "25 Dec"
    return f"{due.day} {due.strftime('%b %Y')}"


def add_months(day, months):
    """Move a date forward by some months. 31 Jan + 1 month = 28 (or 29) Feb."""
    month_index = day.month - 1 + months
    year = day.year + month_index // 12
    month = month_index % 12 + 1
    last_day = calendar.monthrange(year, month)[1]
    return date(year, month, min(day.day, last_day))


def next_due_date(due, repeat, today=None):
    """Work out the next due date of a repeating task.

    The new date is always after today, so a daily task that you finish
    late does not come back already overdue.
    """
    today = today or date.today()

    def step(day):
        if repeat == "daily":
            return day + timedelta(days=1)
        if repeat == "weekly":
            return day + timedelta(days=7)
        return add_months(day, 1)  # monthly

    following = step(due)
    while following <= today:
        following = step(following)
    return following


def days_left(task, today=None):
    """Days until the task is due (negative if late), or None if it has no due date."""
    if not task["due"]:
        return None
    today = today or date.today()
    return (date.fromisoformat(task["due"]) - today).days


def is_overdue(task, today=None):
    left = days_left(task, today)
    return not task["done"] and left is not None and left < 0


def is_due_today(task, today=None):
    return not task["done"] and days_left(task, today) == 0


# ===========================================================================
# Creating and changing tasks
# ===========================================================================

def check_title(title):
    title = title.strip()
    if not title:
        raise ValueError("The title cannot be empty.")
    return title


def check_choice(value, allowed, name):
    if value not in allowed:
        raise ValueError(f"{name} must be one of: {', '.join(allowed)}.")
    return value


def next_id(tasks):
    """Return a new id that is one more than the biggest id in use."""
    return max((task["id"] for task in tasks), default=0) + 1


def add_task(tasks, title, priority="medium", due=None, category="",
             notes="", repeat="none", today=None):
    """Create a new task, add it to the list and return it.

    `due` is a date object (or None).
    A repeating task with no due date starts today.
    """
    today = today or date.today()
    check_choice(priority, PRIORITIES, "Priority")
    check_choice(repeat, REPEATS, "Repeat")
    if repeat != "none" and due is None:
        due = today
    task = {
        "id": next_id(tasks),
        "title": check_title(title),
        "notes": notes.strip(),
        "priority": priority,
        "category": category.strip(),
        "due": due.isoformat() if due else None,
        "repeat": repeat,
        "done": False,
        "created": today.isoformat(),
        "completed": None,
        "subtasks": [],
    }
    tasks.append(task)
    return task


def find_task(tasks, task_id):
    """Return the task with this id, or None if there isn't one."""
    for task in tasks:
        if task["id"] == task_id:
            return task
    return None


def parse_ids(text):
    """Read task numbers such as '3', '1,4,7', '2 5' or '2-5'.

    Raises ValueError if the text has something that is not a number.
    """
    ids = []
    for piece in text.replace(",", " ").split():
        if "-" in piece:
            start, _, end = piece.partition("-")
            if not (start.isdigit() and end.isdigit()):
                raise ValueError(f"'{piece}' is not a task number or range.")
            ids.extend(range(int(start), int(end) + 1))
        elif piece.isdigit():
            ids.append(int(piece))
        else:
            raise ValueError(f"'{piece}' is not a task number.")
    if not ids:
        raise ValueError("Please type at least one task number.")
    return list(dict.fromkeys(ids))  # remove repeats, keep the order


def complete_task(tasks, task_id, today=None):
    """Mark a task as done.

    Returns (task, next_task):
      - task is None if no task has that id
      - next_task is the new copy created for a repeating task, otherwise None
    """
    today = today or date.today()
    task = find_task(tasks, task_id)
    if task is None or task["done"]:
        return task, None
    task["done"] = True
    task["completed"] = today.isoformat()

    next_task = None
    if task["repeat"] != "none":
        due = date.fromisoformat(task["due"]) if task["due"] else today
        next_task = copy.deepcopy(task)
        next_task.update({
            "id": next_id(tasks),
            "due": next_due_date(due, task["repeat"], today).isoformat(),
            "done": False,
            "completed": None,
            "created": today.isoformat(),
        })
        for subtask in next_task["subtasks"]:
            subtask["done"] = False
        tasks.append(next_task)
        # Only the newest copy keeps repeating.
        task["repeat"] = "none"
    return task, next_task


def reopen_task(tasks, task_id):
    """Mark a finished task as not done. Returns the task, or None if not found."""
    task = find_task(tasks, task_id)
    if task is not None:
        task["done"] = False
        task["completed"] = None
    return task


def edit_task(tasks, task_id, changes, today=None):
    """Change some fields of a task.

    `changes` is a dictionary, e.g. {"title": "New title", "due": None}.
    Allowed keys: title, notes, priority, category, due (a date or None), repeat.
    Returns the task, or None if not found.
    """
    task = find_task(tasks, task_id)
    if task is None:
        return None
    for key, value in changes.items():
        if key == "title":
            task["title"] = check_title(value)
        elif key in ("notes", "category"):
            task[key] = value.strip()
        elif key == "priority":
            task["priority"] = check_choice(value, PRIORITIES, "Priority")
        elif key == "repeat":
            task["repeat"] = check_choice(value, REPEATS, "Repeat")
        elif key == "due":
            task["due"] = value.isoformat() if value else None
        else:
            raise ValueError(f"Cannot change '{key}'.")
    if task["repeat"] != "none" and not task["due"]:
        task["due"] = (today or date.today()).isoformat()
    return task


def delete_task(tasks, task_id):
    """Remove a task. Returns the removed task, or None if not found."""
    task = find_task(tasks, task_id)
    if task is not None:
        tasks.remove(task)
    return task


def clear_completed(tasks):
    """Remove every finished task. Returns how many were removed."""
    before = len(tasks)
    tasks[:] = [task for task in tasks if not task["done"]]
    return before - len(tasks)


# --- Subtasks (a small checklist inside a task) ---------------------------

def add_subtask(task, title):
    task["subtasks"].append({"title": check_title(title), "done": False})


def get_subtask(task, number):
    """Subtasks are numbered from 1 for the user."""
    if not 1 <= number <= len(task["subtasks"]):
        raise ValueError(f"There is no step {number}.")
    return task["subtasks"][number - 1]


def toggle_subtask(task, number):
    """Tick or untick a subtask. Returns its new state."""
    subtask = get_subtask(task, number)
    subtask["done"] = not subtask["done"]
    return subtask["done"]


def delete_subtask(task, number):
    get_subtask(task, number)
    return task["subtasks"].pop(number - 1)


def subtask_progress(task):
    """Return (finished steps, total steps)."""
    done = sum(1 for subtask in task["subtasks"] if subtask["done"])
    return done, len(task["subtasks"])


# ===========================================================================
# Finding, filtering and sorting
# ===========================================================================

def matches(task, query):
    """True if the search text appears in the title, notes, category or steps."""
    query = query.strip().lower()
    places = [task["title"], task["notes"], task["category"]]
    places += [subtask["title"] for subtask in task["subtasks"]]
    return any(query in place.lower() for place in places)


def select_tasks(tasks, view="pending", today=None, category=None, query=None):
    """Pick the tasks to show.

    view can be:
      "all"      every task
      "pending"  tasks that are not done
      "done"     finished tasks
      "today"    not done, and due today or overdue
      "upcoming" not done, due in the next 7 days (after today)
    You can also narrow by category and/or a search query.
    """
    today = today or date.today()
    chosen = []
    for task in tasks:
        left = days_left(task, today)
        if view == "pending" and task["done"]:
            continue
        if view == "done" and not task["done"]:
            continue
        if view == "today" and (task["done"] or left is None or left > 0):
            continue
        if view == "upcoming" and (task["done"] or left is None or not 1 <= left <= 7):
            continue
        if category is not None and task["category"].lower() != category.lower():
            continue
        if query and not matches(task, query):
            continue
        chosen.append(task)
    return chosen


def sort_tasks(tasks, mode="smart"):
    """Return the tasks in a new order. Unfinished tasks always come first.

    smart    : by due date (overdue first, no date last), then priority
    due      : by due date only
    priority : high priority first, then due date
    created  : oldest first
    title    : A to Z
    """
    far_future = "9999-12-31"

    def key(task):
        due = task["due"] or far_future
        priority = -PRIORITIES.index(task["priority"])
        if mode == "priority":
            order = (priority, due)
        elif mode == "due":
            order = (due,)
        elif mode == "created":
            order = ()
        elif mode == "title":
            order = (task["title"].lower(),)
        else:  # smart
            order = (due, priority)
        return (task["done"],) + order + (task["id"],)

    return sorted(tasks, key=key)


def list_categories(tasks):
    """Return {category name: number of unfinished tasks}, ignoring upper/lower case."""
    found = {}
    names = {}
    for task in tasks:
        name = task["category"]
        if not name:
            continue
        lower = name.lower()
        names.setdefault(lower, name)  # keep the first spelling we saw
        found.setdefault(names[lower], 0)
        if not task["done"]:
            found[names[lower]] += 1
    return dict(sorted(found.items(), key=lambda item: item[0].lower()))


# ===========================================================================
# Statistics
# ===========================================================================

def statistics(tasks, today=None):
    """Return a dictionary of numbers about the task list."""
    today = today or date.today()
    week_ago = today - timedelta(days=6)
    done = [task for task in tasks if task["done"]]
    pending = [task for task in tasks if not task["done"]]

    finished_this_week = 0
    for task in done:
        if task["completed"] and date.fromisoformat(task["completed"]) >= week_ago:
            finished_this_week += 1

    by_priority = {name: 0 for name in PRIORITIES}
    for task in pending:
        by_priority[task["priority"]] += 1

    return {
        "total": len(tasks),
        "done": len(done),
        "pending": len(pending),
        "overdue": sum(1 for task in tasks if is_overdue(task, today)),
        "due_today": sum(1 for task in tasks if is_due_today(task, today)),
        "finished_this_week": finished_this_week,
        "percent_done": round(100 * len(done) / len(tasks)) if tasks else 0,
        "pending_by_priority": by_priority,
        "pending_by_category": list_categories(tasks),
    }


# ===========================================================================
# Undo
# ===========================================================================

def remember(history, tasks):
    """Save a copy of the task list so the next change can be undone."""
    history.append(copy.deepcopy(tasks))
    del history[:-UNDO_LIMIT]


def undo(history, tasks):
    """Put the task list back to how it was before the last change.

    Returns False if there is nothing to undo.
    """
    if not history:
        return False
    tasks[:] = history.pop()
    return True


# ===========================================================================
# Saving, loading and exporting
# ===========================================================================

DEFAULT_SETTINGS = {"sort": "smart"}


def normalize_task(raw):
    """Fill in any missing fields, so files saved by older versions still work."""
    task = {
        "notes": "",
        "priority": "medium",
        "category": "",
        "due": None,
        "repeat": "none",
        "done": False,
        "created": date.today().isoformat(),
        "completed": None,
        "subtasks": [],
    }
    task.update(raw)
    if task["priority"] not in PRIORITIES:
        task["priority"] = "medium"
    if task["repeat"] not in REPEATS:
        task["repeat"] = "none"
    return task


def load_data(path):
    """Read tasks and settings from the JSON file.

    Returns (tasks, settings, warning). `warning` is a message for the user,
    or None if everything was fine.
    If the file is damaged, it is kept as "<name>.broken" so nothing is lost.
    """
    settings = dict(DEFAULT_SETTINGS)
    if not os.path.exists(path):
        return [], settings, None
    try:
        with open(path, "r", encoding="utf-8") as file:
            data = json.load(file)
        if isinstance(data, list):  # the first version saved only a list
            data = {"tasks": data}
        tasks = [normalize_task(task) for task in data["tasks"]]
        settings.update(data.get("settings", {}))
    except (ValueError, KeyError, TypeError, OSError):
        backup = path + ".broken"
        try:
            os.replace(path, backup)
        except OSError:
            backup = None
        message = "Your saved tasks could not be read, so the list starts empty."
        if backup:
            message += f" The old file was kept as {os.path.basename(backup)}."
        return [], settings, message
    if settings.get("sort") not in SORT_MODES:
        settings["sort"] = "smart"
    return tasks, settings, None


def save_data(tasks, settings, path):
    """Write tasks and settings to the JSON file.

    It writes to a temporary file first, then swaps it in, so a crash in the
    middle of saving cannot damage your list.
    """
    temporary = path + ".tmp"
    with open(temporary, "w", encoding="utf-8") as file:
        json.dump({"version": 2, "settings": settings, "tasks": tasks}, file, indent=2)
    os.replace(temporary, path)


def export_csv(tasks, path):
    """Save the tasks as a CSV file that opens in Excel or Google Sheets."""
    columns = ["id", "title", "done", "priority", "category", "due",
               "repeat", "created", "completed", "notes", "subtasks"]
    with open(path, "w", newline="", encoding="utf-8") as file:
        writer = csv.writer(file)
        writer.writerow(columns)
        for task in tasks:
            steps = "; ".join(
                ("[x] " if step["done"] else "[ ] ") + step["title"]
                for step in task["subtasks"]
            )
            writer.writerow([
                task["id"], task["title"], "yes" if task["done"] else "no",
                task["priority"], task["category"], task["due"] or "",
                task["repeat"], task["created"], task["completed"] or "",
                task["notes"], steps,
            ])


def export_text(tasks, path, today=None):
    """Save the tasks as a plain-text checklist you can print or share."""
    today = today or date.today()
    lines = [f"My To-Do List ({today.strftime('%d %b %Y')})", ""]
    for task in sort_tasks(tasks):
        line = ("[x] " if task["done"] else "[ ] ") + task["title"]
        extras = [task["priority"]]
        if task["category"]:
            extras.append("#" + task["category"])
        if task["due"]:
            extras.append("due " + task["due"])
        lines.append(f"{line}  ({', '.join(extras)})")
        for step in task["subtasks"]:
            lines.append(("    [x] " if step["done"] else "    [ ] ") + step["title"])
        if task["notes"]:
            lines.append("    Note: " + task["notes"])
    with open(path, "w", encoding="utf-8") as file:
        file.write("\n".join(lines) + "\n")
