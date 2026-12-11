"""Tests for todo.py. Run with:  python -m unittest test_todo.py"""

import os
import tempfile
import unittest

import todo


class TodoTests(unittest.TestCase):
    def setUp(self):
        self.tasks = []

    def test_add_task(self):
        task = todo.add_task(self.tasks, "  Finish homework  ", "high")
        self.assertEqual(task["id"], 1)
        self.assertEqual(task["title"], "Finish homework")
        self.assertEqual(task["priority"], "high")
        self.assertFalse(task["done"])
        self.assertEqual(len(self.tasks), 1)

    def test_ids_keep_increasing_after_delete(self):
        todo.add_task(self.tasks, "A")
        todo.add_task(self.tasks, "B")
        todo.delete_task(self.tasks, 1)
        task = todo.add_task(self.tasks, "C")
        self.assertEqual(task["id"], 3)

    def test_empty_title_and_bad_priority_rejected(self):
        with self.assertRaises(ValueError):
            todo.add_task(self.tasks, "   ")
        with self.assertRaises(ValueError):
            todo.add_task(self.tasks, "Read", "urgent")

    def test_mark_done_and_undo(self):
        todo.add_task(self.tasks, "Read a book")
        self.assertTrue(todo.mark_done(self.tasks, 1))
        self.assertTrue(self.tasks[0]["done"])
        self.assertTrue(todo.mark_done(self.tasks, 1, done=False))
        self.assertFalse(self.tasks[0]["done"])
        self.assertFalse(todo.mark_done(self.tasks, 99))

    def test_edit_task(self):
        todo.add_task(self.tasks, "Old")
        self.assertTrue(todo.edit_task(self.tasks, 1, "New", "low"))
        self.assertEqual(self.tasks[0]["title"], "New")
        self.assertEqual(self.tasks[0]["priority"], "low")
        self.assertFalse(todo.edit_task(self.tasks, 5, "x"))

    def test_clear_completed(self):
        todo.add_task(self.tasks, "A")
        todo.add_task(self.tasks, "B")
        todo.mark_done(self.tasks, 1)
        self.assertEqual(todo.clear_completed(self.tasks), 1)
        self.assertEqual([t["title"] for t in self.tasks], ["B"])

    def test_filter_and_sort(self):
        todo.add_task(self.tasks, "low one", "low")
        todo.add_task(self.tasks, "high one", "high")
        todo.add_task(self.tasks, "finished", "high")
        todo.mark_done(self.tasks, 3)
        titles = [t["title"] for t in todo.filter_tasks(self.tasks, "all")]
        self.assertEqual(titles, ["high one", "low one", "finished"])
        self.assertEqual(len(todo.filter_tasks(self.tasks, "pending")), 2)
        self.assertEqual(len(todo.filter_tasks(self.tasks, "done")), 1)

    def test_save_and_load(self):
        todo.add_task(self.tasks, "Saved task")
        with tempfile.TemporaryDirectory() as folder:
            path = os.path.join(folder, "todos.json")
            self.assertEqual(todo.load_tasks(path), [])  # file missing
            todo.save_tasks(self.tasks, path)
            self.assertEqual(todo.load_tasks(path), self.tasks)

    def test_load_damaged_file(self):
        with tempfile.TemporaryDirectory() as folder:
            path = os.path.join(folder, "todos.json")
            with open(path, "w") as f:
                f.write("not json")
            self.assertEqual(todo.load_tasks(path), [])


if __name__ == "__main__":
    unittest.main()
