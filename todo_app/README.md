# To-Do List App

A command-line to-do list written in plain Python. It needs no extra libraries, only Python 3.7 or newer.

```
============================== TO-DO LIST ==============================
  5 to do | 1 overdue | 1 due today | 2 done

  SEE YOUR TASKS                      CHANGE YOUR TASKS
   1. Tasks to do                      9. Add a task
   2. Due today and overdue           10. Mark task(s) as done
   3. Due in the next 7 days          11. Mark task(s) as not done
   4. All tasks                       12. Edit a task
   5. Finished tasks                  13. Steps (checklist inside a task)
   6. Tasks in a category             14. Delete task(s)
   7. Search                          15. Clear finished tasks
   8. Task details                    16. Undo last change

  MORE
  17. Statistics
  18. Change sort order
  19. Export to CSV or text file

   0. Exit
========================================================================
```

```
Tasks to do
  [ ]   2. Return library book   medium  #School  due 2 days overdue
  [ ]   1. Finish maths homework   high  #School  due today  1/2 steps  +note
  [ ]   7. Practice guitar   low  #Hobby  due tomorrow  repeats daily
  [ ]   4. Science project   high  #School  due Tuesday
  [ ]   5. Buy birthday gift   medium  #Home  due 31 Dec
```

## Features

**Organise tasks**
- **Due dates** you can type in a natural way: `today`, `tomorrow`, `+3` (3 days from now), `fri`, `next week`, `25-12-2026`, `25/12` or `2026-12-25`
- **Priorities**: low, medium or high
- **Categories** such as School, Home or Hobby
- **Notes** for any extra detail
- **Steps**: a small checklist inside a task, shown as progress like `1/2 steps`
- **Repeating tasks** (daily, weekly or monthly). When you finish one, the next one is created with the next due date.

**See what matters**
- When the app starts, it warns you about tasks that are **overdue** or **due today**
- Views for tasks to do, due today and overdue, the next 7 days, all tasks, finished tasks, and one category
- **Search** across titles, notes, categories and steps
- **Sort** the smart way (overdue first, then by date and priority), or by due date, priority, date created or title. The app remembers your choice.
- **Colours**: red for overdue, yellow for due today, green for done
- **Statistics** with a progress bar, a count of what you finished this week, and breakdowns by priority and category

**Work quickly and safely**
- Mark or delete **several tasks at once**: `1,4,7` or `2-5`
- **Undo** your last changes, up to 20 of them
- Asks you to confirm before it deletes anything
- **Saves automatically** after every change. It saves safely, so a crash can't damage your list.
- If the save file gets damaged, the app keeps a copy as `todos.json.broken` instead of losing it
- **Export** to CSV (opens in Excel or Google Sheets) or to a plain-text checklist
- Still opens task lists saved by the first version of this app

## How to run

```bash
cd todo_app
python todo.py
```

Type the number of an option and press Enter. When the app asks a question, press Enter to skip it or to keep the current value, or type `none` to clear a field.

To turn colours off, set the `NO_COLOR` environment variable.

## Files

| File | What it does |
|------|--------------|
| `todo.py` | The menu: asks you questions and shows your tasks |
| `tasks.py` | The "brain": adding, finishing, sorting, dates, saving (no `input`/`print` here) |
| `test_tasks.py` | Tests for `tasks.py` |
| `test_todo.py` | Tests that drive the menu by typing answers in automatically |
| `todos.json` | Your saved tasks, created the first time you add a task |

## How to run the tests

```bash
cd todo_app
python -m unittest
```
