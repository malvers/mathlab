"""The deck editor's "Änderungen speichern" never publishes a private slide (Doc, 04.12.2026: "Ins Deck aber nicht ins
repo"). Runs deck_edit.publish() against a throwaway repo whose origin is a local bare repo - nothing leaves this
machine, the real repo and GitHub are never touched.

    python3 tools/pptx/test_deck_edit_privat.py
"""
import os
import shutil
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import deck_edit  # noqa: E402

SECRET = "GEHEIMER-TESTTEXT-4711"   # made up: it must never show up on the origin side
JS_OK = "// deck.js stand-in\nif (privat && !LOCAL) { stub.remove(); }\n"


def git(cwd, *args):
    return subprocess.run(["git"] + list(args), cwd=cwd, check=True, capture_output=True, text=True).stdout.strip()


def deck_page(word):
    return ("<!DOCTYPE html><html><body><div id=\"stage\"><div id=\"deck\">\n" + deck_edit.EDITED_MARK +
            "<section class=\"slide title\"><h1>Titel</h1></section>\n"
            "<section class=\"slide\" data-aus=\"privat/demo-privat.html#1\"></section>\n"
            "<section class=\"slide content\"><h3>%s</h3><img src=\"img/foto.privat.webp\" alt=\"\"></section>\n"
            "</div></div></body></html>\n" % word)


class PrivateSlidesNeverPublished(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp(prefix="deck-edit-privat-")
        self.origin = os.path.join(self.tmp, "origin.git")
        self.work = os.path.join(self.tmp, "work")
        hooks = os.path.join(self.tmp, "no-hooks")
        os.makedirs(hooks)
        git(self.tmp, "init", "-q", "--bare", self.origin)    # no "-b": the git on this Mac is older than 2.28
        git(self.tmp, "init", "-q", self.work)
        for repo in (self.origin, self.work):
            git(repo, "symbolic-ref", "HEAD", "refs/heads/main")
        for k, v in (("user.name", "Test"), ("user.email", "test@example.invalid"), ("commit.gpgsign", "false"),
                     ("core.hooksPath", hooks)):
            git(self.work, "config", k, v)
        git(self.work, "remote", "add", "origin", self.origin)
        self.write(".gitignore", "HTML/decks/privat/\nHTML/decks/img/*.privat.webp\n")
        self.write("HTML/decks/deck.js", JS_OK)
        self.write("HTML/decks/demo.html", deck_page("Vorher"))
        git(self.work, "add", "-A")
        git(self.work, "commit", "-q", "-m", "start")
        git(self.work, "push", "-q", "origin", "main")
        # on this machine only: the private slide and a picture git ignores
        self.write("HTML/decks/privat/demo-privat.html", "<section class=\"slide content\"><h3>%s</h3></section>\n" % SECRET)
        self.write("HTML/decks/img/foto.privat.webp", "not really a picture")
        self.write("HTML/decks/demo.html", deck_page("Nachher"))   # Doc's edit that the button should put live
        self.saved = (deck_edit.REPO, deck_edit.DECKS, deck_edit._assets)
        deck_edit.REPO, deck_edit.DECKS = self.work, os.path.join(self.work, "HTML", "decks")

    def tearDown(self):
        deck_edit.REPO, deck_edit.DECKS, deck_edit._assets = self.saved
        shutil.rmtree(self.tmp, ignore_errors=True)

    def write(self, rel, text):
        path = os.path.join(self.work, rel)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as f:
            f.write(text)

    def origin_files(self):
        return git(self.origin, "ls-tree", "-r", "--name-only", "main").splitlines()

    def origin_has_secret(self):
        r = subprocess.run(["git", "grep", "-q", SECRET, "main"], cwd=self.origin, capture_output=True)
        return r.returncode == 0

    def test_private_paths_are_recognised(self):
        self.assertTrue(deck_edit._private("HTML/decks/privat/demo-privat.html"))
        self.assertTrue(deck_edit._private("HTML/decks/Privat/x.html"))             # macOS: one folder for both
        self.assertTrue(deck_edit._private("HTML/decks/img/foto.privat.webp"))      # ignored by a .gitignore rule
        self.assertFalse(deck_edit._private("HTML/decks/demo.html"))
        self.assertFalse(deck_edit._private("HTML/decks/vorspann/x.html"))

    def test_assets_leave_private_files_out(self):
        base = git(self.work, "rev-parse", "origin/main")
        with open(os.path.join(self.work, "HTML/decks/demo.html"), encoding="utf-8") as f:
            self.assertEqual(deck_edit._assets(f.read(), base), [])

    def test_publish_puts_the_deck_live_but_never_the_private_slide(self):
        status, reply = deck_edit.publish("demo.html")
        self.assertEqual(status, 200, reply)
        self.assertEqual(reply["files"], ["HTML/decks/demo.html"])
        files = self.origin_files()
        self.assertNotIn("HTML/decks/privat/demo-privat.html", files)
        self.assertNotIn("HTML/decks/img/foto.privat.webp", files)
        self.assertFalse(self.origin_has_secret())
        self.assertIn("Nachher", git(self.origin, "show", "main:HTML/decks/demo.html"))   # the stub went, the slide not

    def test_last_gate_refuses_whatever_picked_a_private_file_up(self):
        deck_edit._assets = lambda page, base, own=True: ["HTML/decks/privat/demo-privat.html"]   # a future bug
        before = git(self.origin, "rev-parse", "main")
        status, reply = deck_edit.publish("demo.html")
        self.assertEqual(status, 422, reply)
        self.assertIn("privat", reply["error"])
        self.assertEqual(git(self.origin, "rev-parse", "main"), before)
        self.assertFalse(self.origin_has_secret())

    def test_refused_while_main_deck_js_would_show_the_stub_online(self):
        self.write("HTML/decks/deck.js", "// an old deck.js without the private rule\n")
        git(self.work, "commit", "-q", "-am", "old deck.js")
        git(self.work, "push", "-q", "origin", "main")
        before = git(self.origin, "rev-parse", "main")
        status, reply = deck_edit.publish("demo.html")
        self.assertEqual(status, 422, reply)
        self.assertIn("deck.js", reply["error"])
        self.assertEqual(git(self.origin, "rev-parse", "main"), before)


if __name__ == "__main__":
    unittest.main(verbosity=2)
