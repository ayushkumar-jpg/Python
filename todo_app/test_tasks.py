"""Tests for tasks.py. Run all tests with:  python -m unittest"""

import json
import os
import tempfile
import unittest
from datetime import date

import tasks as core

# A fixed "today" (a Friday) so the tests give the same result on any day.
TODAY = date(2026, 12, 11)


class DateTests(unittest.TestCase):
    def test_words(self):
        self.assertEqual(core.parse_date("today", TODAY), TODAY)
        self.assertEqual(core.parse_date("Tomorrow", TODAY), date(2026, 12, 12))
        self.assertEqual(core.parse_date("+3", TODAY), date(2026, 12, 14))
        self.assertEqual(core.parse_date("next week", TODAY), date(2026, 12, 18))

    def test_weekdays_are_always_in_the_future(self):
        self.assertEqual(core.parse_date("mon", TODAY), date(2026, 12, 14))
        self.assertEqual(core.parse_date("friday", TODAY), date(2026, 12, 18))

    def test_numbers(self):
        self.assertEqual(core.parse_date("2026-12-25", TODAY), date(2026, 12, 25))
        self.assertEqual(core.parse_date("25-12-2026", TODAY), date(2026, 12, 25))
        self.assertEqual(core.parse_date("25/12/26", TODAY), date(2026, 12, 25))
        self.assertEqual(core.parse_date("25/12", TODAY), date(2026, 12, 25))
        self.assertEqual(core.parse_date("1/1", TODAY), date(2027, 1, 1))  # already gone this year

    def test_bad_dates(self):
        for text in ["", "someday", "31-02-2026", "12/34/56/78", "+x"]:
            with self.assertRaises(ValueError, msg=text):
                core.parse_date(text, TODAY)

    def test_describe_due(self):
        self.assertEqual(core.describe_due("2026-12-11", TODAY), "today")
        self.assertEqual(core.describe_due("2026-12-12", TODAY), "tomorrow")
        self.assertEqual(core.describe_due("2026-12-10", TODAY), "yesterday (overdue)")
        self.assertEqual(core.describe_due("2026-12-08", TODAY), "3 days overdue")
        self.assertEqual(core.describe_due("2026-12-15", TODAY), "Tuesday")
        self.assertEqual(core.describe_due("2026-12-25", TODAY), "25 Dec")
        self.assertEqual(core.describe_due("2027-01-05", TODAY), "5 Jan 2027")

    def test_add_months_handles_short_months(self):
        self.assertEqual(core.add_months(date(2026, 1, 31), 1), date(2026, 2, 28))
        self.assertEqual(core.add_months(date(2026, 12, 15), 1), date(2027, 1, 15))

    def test_next_due_date_skips_to_the_future(self):
        self.assertEqual(core.next_due_date(TODAY, "daily", TODAY), date(2026, 12, 12))
        self.assertEqual(core.next_due_date(date(2026, 12, 1), "weekly", TODAY), date(2026, 12, 15))
        self.assertEqual(core.next_due_date(date(2026, 11, 30), "monthly", TODAY), date(2026, 12, 30))


class TaskTests(unittest.TestCase):
    def setUp(self):
        self.tasks = []

    def add(self, title, **options):
        return core.add_task(self.tasks, title, today=TODAY, **options)

    def test_add_task(self):
        task = self.add("  Finish homework ", priority="high", due=date(2026, 12, 14),
                        category="School", notes="Ex 4.2")
        self.assertEqual(task["id"], 1)
        self.assertEqual(task["title"], "Finish homework")
        self.assertEqual(task["due"], "2026-12-14")
        self.assertEqual(task["category"], "School")
        self.assertEqual(task["created"], "2026-12-11")
        self.assertFalse(task["done"])

    def test_bad_input_is_rejected(self):
        with self.assertRaises(ValueError):
            self.add("   ")
        with self.assertRaises(ValueError):
            self.add("Read", priority="urgent")
        with self.assertRaises(ValueError):
            self.add("Read", repeat="yearly")
        self.assertEqual(self.tasks, [])

    def test_repeating_task_without_date_starts_today(self):
        self.assertEqual(self.add("Water plants", repeat="daily")["due"], "2026-12-11")

    def test_ids_keep_increasing_after_delete(self):
        self.add("A")
        self.add("B")
        core.delete_task(self.tasks, 1)
        self.assertEqual(self.add("C")["id"], 3)

    def test_parse_ids(self):
        self.assertEqual(core.parse_ids("3"), [3])
        self.assertEqual(core.parse_ids("1, 4 7"), [1, 4, 7])
        self.assertEqual(core.parse_ids("2-4,3"), [2, 3, 4])
        for text in ["", "x", "1-a"]:
            with self.assertRaises(ValueError):
                core.parse_ids(text)

    def test_complete_and_reopen(self):
        self.add("Read")
        task, next_task = core.complete_task(self.tasks, 1, TODAY)
        self.assertTrue(task["done"])
        self.assertEqual(task["completed"], "2026-12-11")
        self.assertIsNone(next_task)
        core.reopen_task(self.tasks, 1)
        self.assertFalse(task["done"])
        self.assertIsNone(task["completed"])
        self.assertEqual(core.complete_task(self.tasks, 99, TODAY), (None, None))

    def test_completing_a_repeating_task_makes_the_next_one(self):
        task = self.add("Gym", repeat="weekly", due=date(2026, 12, 9))
        core.add_subtask(task, "Warm up")
        core.toggle_subtask(task, 1)
        _, next_task = core.complete_task(self.tasks, task["id"], TODAY)
        self.assertEqual(next_task["id"], 2)
        self.assertEqual(next_task["due"], "2026-12-16")
        self.assertEqual(next_task["repeat"], "weekly")
        self.assertFalse(next_task["done"])
        self.assertFalse(next_task["subtasks"][0]["done"])  # steps start fresh
        self.assertEqual(task["repeat"], "none")  # the old one stops repeating

    def test_edit_task(self):
        self.add("Old", category="Home")
        core.edit_task(self.tasks, 1, {"title": "New", "priority": "low",
                                       "due": date(2026, 12, 20), "category": ""})
        task = self.tasks[0]
        self.assertEqual((task["title"], task["priority"], task["due"], task["category"]),
                         ("New", "low", "2026-12-20", ""))
        core.edit_task(self.tasks, 1, {"due": None})
        self.assertIsNone(task["due"])
        self.assertIsNone(core.edit_task(self.tasks, 5, {"title": "x"}))
        with self.assertRaises(ValueError):
            core.edit_task(self.tasks, 1, {"colour": "red"})

    def test_subtasks(self):
        task = self.add("Project")
        core.add_subtask(task, "Research")
        core.add_subtask(task, "Write")
        self.assertTrue(core.toggle_subtask(task, 1))
        self.assertEqual(core.subtask_progress(task), (1, 2))
        core.delete_subtask(task, 2)
        self.assertEqual(core.subtask_progress(task), (1, 1))
        with self.assertRaises(ValueError):
            core.toggle_subtask(task, 5)

    def test_clear_completed(self):
        self.add("A")
        self.add("B")
        core.complete_task(self.tasks, 1, TODAY)
        self.assertEqual(core.clear_completed(self.tasks), 1)
        self.assertEqual([t["title"] for t in self.tasks], ["B"])

    def test_undo(self):
        history = []
        self.add("Keep me")
        core.remember(history, self.tasks)
        core.delete_task(self.tasks, 1)
        self.assertEqual(self.tasks, [])
        self.assertTrue(core.undo(history, self.tasks))
        self.assertEqual(self.tasks[0]["title"], "Keep me")
        self.assertFalse(core.undo(history, self.tasks))


class ViewTests(unittest.TestCase):
    def setUp(self):
        self.tasks = []
        add = lambda title, **o: core.add_task(self.tasks, title, today=TODAY, **o)
        add("Late essay", due=date(2026, 12, 9), category="School", priority="low")   # 1
        add("Buy milk", due=TODAY, category="home")                                    # 2
        add("Science test", due=date(2026, 12, 15), category="School", priority="high")  # 3
        add("Someday idea", notes="learn guitar")                                      # 4
        add("Finished", due=TODAY, category="Home")                                    # 5
        core.complete_task(self.tasks, 5, TODAY)

    def titles(self, chosen):
        return [task["title"] for task in chosen]

    def test_views(self):
        select = lambda view, **o: self.titles(core.select_tasks(self.tasks, view, TODAY, **o))
        self.assertEqual(len(select("all")), 5)
        self.assertEqual(len(select("pending")), 4)
        self.assertEqual(select("done"), ["Finished"])
        self.assertEqual(select("today"), ["Late essay", "Buy milk"])
        self.assertEqual(select("upcoming"), ["Science test"])
        self.assertEqual(select("all", category="SCHOOL"), ["Late essay", "Science test"])
        self.assertEqual(select("all", query="GUITAR"), ["Someday idea"])

    def test_overdue_and_due_today(self):
        self.assertTrue(core.is_overdue(self.tasks[0], TODAY))
        self.assertTrue(core.is_due_today(self.tasks[1], TODAY))
        self.assertFalse(core.is_due_today(self.tasks[4], TODAY))  # done tasks don't count

    def test_sorting(self):
        sort = lambda mode: self.titles(core.sort_tasks(self.tasks, mode))
        self.assertEqual(sort("smart"), ["Late essay", "Buy milk", "Science test", "Someday idea", "Finished"])
        self.assertEqual(sort("priority"), ["Science test", "Buy milk", "Someday idea", "Late essay", "Finished"])
        self.assertEqual(sort("title"), ["Buy milk", "Late essay", "Science test", "Someday idea", "Finished"])

    def test_categories_ignore_case(self):
        self.assertEqual(core.list_categories(self.tasks), {"home": 1, "School": 2})

    def test_statistics(self):
        stats = core.statistics(self.tasks, TODAY)
        self.assertEqual(stats["total"], 5)
        self.assertEqual(stats["done"], 1)
        self.assertEqual(stats["overdue"], 1)
        self.assertEqual(stats["due_today"], 1)
        self.assertEqual(stats["finished_this_week"], 1)
        self.assertEqual(stats["percent_done"], 20)
        self.assertEqual(stats["pending_by_priority"], {"low": 1, "medium": 2, "high": 1})


class FileTests(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.path = os.path.join(self.folder.name, "todos.json")

    def tearDown(self):
        self.folder.cleanup()

    def test_save_and_load(self):
        tasks = []
        task = core.add_task(tasks, "Saved", due=TODAY, today=TODAY)
        core.add_subtask(task, "step")
        self.assertEqual(core.load_data(self.path), ([], {"sort": "smart"}, None))
        core.save_data(tasks, {"sort": "title"}, self.path)
        self.assertEqual(core.load_data(self.path), (tasks, {"sort": "title"}, None))
        self.assertFalse(os.path.exists(self.path + ".tmp"))

    def test_loads_files_from_the_first_version(self):
        old = [{"id": 4, "title": "Old task", "priority": "high", "done": True, "created": "2026-12-01"}]
        with open(self.path, "w") as file:
            json.dump(old, file)
        tasks, _, warning = core.load_data(self.path)
        self.assertIsNone(warning)
        self.assertEqual(tasks[0]["title"], "Old task")
        self.assertEqual(tasks[0]["subtasks"], [])
        self.assertIsNone(tasks[0]["due"])

    def test_damaged_file_is_kept_as_backup(self):
        with open(self.path, "w") as file:
            file.write("not json")
        tasks, _, warning = core.load_data(self.path)
        self.assertEqual(tasks, [])
        self.assertIn("could not be read", warning)
        self.assertTrue(os.path.exists(self.path + ".broken"))

    def test_exports(self):
        tasks = []
        task = core.add_task(tasks, "Write, essay", category="School", today=TODAY)
        core.add_subtask(task, "Outline")
        csv_path = os.path.join(self.folder.name, "out.csv")
        text_path = os.path.join(self.folder.name, "out.txt")
        core.export_csv(tasks, csv_path)
        core.export_text(tasks, text_path, TODAY)
        with open(csv_path, encoding="utf-8") as file:
            self.assertIn('"Write, essay"', file.read())
        with open(text_path, encoding="utf-8") as file:
            text = file.read()
        self.assertIn("[ ] Write, essay  (medium, #School)", text)
        self.assertIn("    [ ] Outline", text)


if __name__ == "__main__":
    unittest.main()
