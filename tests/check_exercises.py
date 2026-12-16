"""Extended test. Run trusted bundled examples in Chromium and local Python."""

import json
import subprocess
import sys
import unittest

from playwright.sync_api import expect

from test_app import BrowserCase, ROOT


MOCK_SLOTS = {0: ["07"], 1: ["windows", "area"], 3: ["quiet", "pool"],
              5: ["budget"], 6: ["plan"], 8: ["gate"]}


class Exercises(BrowserCase):
    def run_solution(self, task, key):
        spec = self.specs[task]
        source = spec["solution"]
        self.field("code." + key).fill(source)
        self.action(f"run:{task}:{key}").click()
        results = self.page.locator(f'[data-results="{key}"] strong')
        count = spec["checks"]
        expect(results).to_have_text(f"{count} / {count} checks passed", timeout=90000)
        report = json.loads(self.record()["v"]["check." + key])
        self.assertEqual(len(report["checks"]), count)
        self.assertTrue(all(check["ok"] for check in report["checks"]))
        self.assertFalse(report["issue"])

        # This profile contains only checked-in examples. Never execute an import.
        download = self.download(f"exportCode:{task}:{key}").decode()
        self.assertIn(source, download)
        result = subprocess.run(
            [sys.executable, "-I", "-"], input=download, text=True,
            timeout=30, capture_output=True
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn(f"{count}/{count} checks passed", result.stdout)
        self.covered.add(task)
        print(f"{task} ({key}) passed {count} checks in both runners", flush=True)

    def test_examples(self):
        js = (ROOT / "app.js").read_text(encoding="utf8")
        data = json.JSONDecoder().raw_decode(js.split("const DATA=", 1)[1])[0]
        self.specs = data["labs"] | data["mockLabs"]
        self.covered = set()
        for task in data["labs"]:
            with self.subTest(lab=task):
                self.open("lab:" + task)
                self.run_solution(task, task)
                self.page.reload()
                expect(self.page.locator(".result strong")).to_be_visible()
                expect(self.page.locator("#warning")).to_be_hidden()
        self.open("place")
        self.run_solution("baseline", "baseline")
        self.open("place:repair")
        self.run_solution("baseline", "repairBaseline")
        for mock, problems in MOCK_SLOTS.items():
            self.open(f"exam:{mock}")
            self.action(f"beginMock:{mock}:0").click()
            for index, task in enumerate(problems):
                if index:
                    self.action(f"set:mock{mock}.problem:{index}").click()
                self.run_solution(task, f"mock{mock}p{index}")
            self.action("discardMock").click()
            self.action("confirmDiscard").click()
        self.assertSetEqual(self.covered, set(self.specs))
        count = sum(self.specs[t]["checks"] for t in self.covered)
        print(f"{len(self.covered)} exercises and {count} distinct checks")


if __name__ == "__main__":
    unittest.main(verbosity=2)
