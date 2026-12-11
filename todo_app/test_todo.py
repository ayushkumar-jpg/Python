"""Tests for the menu in todo.py: they type answers in for you and check the result.

Run all tests with:  python -m unittest
"""

import contextlib
import io
import os
import tempfile
import unittest
from unittest import mock

import tasks as core
import todo


class MenuTests(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.path = os.path.join(self.folder.name, "todos.json")

    def tearDown(self):
        self.folder.cleanup()

    def run_app(self, *answers):
        """Run the app, typing each answer in turn. Returns what it printed."""
        output = io.StringIO()
        with mock.patch("builtins.input", side_effect=list(answers)), \
                contextlib.redirect_stdout(output):
            todo.main(self.path)
        return output.getvalue()

    def saved_tasks(self):
        return core.load_data(self.path)[0]

    def test_add_finish_and_undo(self):
        self.run_app(
            # add: title, due, priority, category, repeat, notes, then "press Enter"
            "9", "Maths homework", "tomorrow", "h", "School", "", "Ex 4.2", "",
            "9", "Buy milk", "", "", "", "", "", "",
            "10", "2", "",   # mark task 2 done
            "16", "",        # undo that
            "0",
        )
        tasks = self.saved_tasks()
        self.assertEqual([t["title"] for t in tasks], ["Maths homework", "Buy milk"])
        self.assertEqual(tasks[0]["priority"], "high")
        self.assertEqual(tasks[0]["category"], "School")
        self.assertEqual(tasks[0]["notes"], "Ex 4.2")
        self.assertFalse(tasks[1]["done"])  # the undo worked

    def test_edit_steps_delete_and_views(self):
        self.run_app(
            "9", "Project", "", "", "", "", "", "",
            "12", "1", "Science project", "fri", "", "", "", "none", "",  # edit
            "13", "1", "a", "Research", "a", "Poster", "1", "d2", "", "",  # steps
            "1", "", "2", "", "3", "", "4", "", "5", "", "7", "science", "",
            "8", "1", "", "17", "", "18", "title", "", "19", "text", "",
            "9", "Temp", "", "", "", "", "", "",
            "14", "2", "y", "",   # delete task 2
            "0",
        )
        tasks = self.saved_tasks()
        self.assertEqual(len(tasks), 1)
        self.assertEqual(tasks[0]["title"], "Science project")
        self.assertIsNotNone(tasks[0]["due"])
        self.assertEqual(tasks[0]["subtasks"], [{"title": "Research", "done": True}])
        self.assertEqual(core.load_data(self.path)[1]["sort"], "title")
        self.assertTrue(os.path.exists(os.path.join(self.folder.name, "todos_export.txt")))

    def test_bad_input_does_not_crash(self):
        output = self.run_app(
            "42", "8", "abc", "", "10", "1-x", "", "9", "Task", "someday", "today",
            "urgent", "high", "", "", "", "", "0",
        )
        self.assertIn("That is not an option", output)
        self.assertIn("I don't understand the date", output)
        self.assertEqual(self.saved_tasks()[0]["priority"], "high")


if __name__ == "__main__":
    unittest.main()
