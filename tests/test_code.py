"""Run only bundled examples and fixed, disposable drafts in these checks."""
import copy
import json
import subprocess
import sys
import unittest

from playwright.sync_api import expect
from test_app import BrowserCase, ROOT, KEY


def bundled():
    js = (ROOT / "app.js").read_text(encoding="utf8")
    return json.JSONDecoder().raw_decode(js.split("const DATA=", 1)[1])[0]


COPY_DRAFT = """from copy import copy

def same(values):
    result = copy(values)
    result.sort(reverse=True)
    return result

def largest_latencies(samples, k):
    return same(samples)[:max(0, k)]

if __name__ == "__main__":
    print("started once")
"""


class Contracts(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data = bundled()
        cls.specs = data["labs"] | data["mockLabs"]
        grader = {}
        exec(data["grader"], grader)
        cls.grade = staticmethod(grader["grade_python"])

    def test_previous_false_positives(self):
        edits = [
            ("12", "if size <= amount", "if size > amount:\n                break\n            if size <= amount"),
            ("13", "reads.append(None)", "reads.append(None)\n                if recent:\n"
             "                    recent.move_to_end(next(iter(recent)))"),
            ("v10", "if p]", "if p == 1]"),
            ("v16", "k not in flagged", "event_id not in flagged"),
            ("20", "k > len(values)", "k >= len(values)"),
            ("20", "k <= 0", "k == 0"),
            ("v20", "k <= 0", "k == 0"),
            ("inbox", "seq <= 2**63 - 1", "seq < 2**63 - 1"),
            ("pool", "(0, 0)", "(0.0, 0.0)"),
            ("pool", "(0, 0)", "(False, False)"),
        ]
        for task, before, after in edits:
            with self.subTest(task=task, bug=after):
                spec = self.specs[task]
                wrong = spec["solution"].replace(before, after)
                if task == "v16":
                    wrong = wrong.replace("flagged.add(k)", "flagged.add(event_id)")
                self.assertNotEqual(spec["solution"], wrong)
                self.assertEqual(self.grade(spec["solution"], spec)["passed"], spec["checks"])
                result = self.grade(wrong, spec)
                self.assertEqual(result["passed"], spec["checks"] - 1)
                if task == "pool":
                    detail = next(c["detail"] for c in result["checks"] if not c["ok"])
                    self.assertIn("int", detail)
                    self.assertIn("bool" if "False" in after else "float", detail)

    def test_pairs_and_types(self):
        for name, old, new in [
            ("budget", "active[0][0] <= second - width", "active[0] < (second - width + 1, 0)"),
            ("plan", "in dependencies:", "in set(dependencies):"),
        ]:
            spec = self.specs[name]
            solution = spec["solution"].replace(old, new)
            if name == "budget":
                solution = solution.replace("active.append((second, size))", "active.append(events[index])")
            self.assertEqual(self.grade(solution, spec)["passed"], spec["checks"])
            self.assertIn("tuple", spec["contract"])
        spec = self.specs["16"]
        self.assertIn("plain dict", spec["contract"])
        for result, wanted in [("defaultdict(int, totals)", "defaultdict"),
                               ("Counter(totals)", "Counter"),
                               ("{k: True for k in totals}", "bool")]:
            source = "from collections import defaultdict, Counter\n" + spec["solution"].replace(
                "return totals", "return " + result)
            failure = self.grade(source, spec)["checks"][-2]
            self.assertFalse(failure["ok"])
            self.assertIn(wanted, failure["detail"])
            self.assertIn("int" if wanted == "bool" else "dict", failure["detail"])

    def test_reproducible_failures(self):
        spec = self.specs["gate"]
        draft = spec["solution"].replace("return False", "self.last_allowed[station] = second\n            return False")
        detail = self.grade(draft, spec)["checks"][0]["detail"]
        self.assertIn("gate = AlertGate(5)", detail)
        self.assertEqual(detail.count("gate.allow("), 4)
        self.assertIn("gate.allow('A', 15)", detail)
        self.assertIn("False", detail)
        spec = copy.deepcopy(self.specs["area"])
        draft = "def largest_area(grid): return '🛰' * 600"
        detail = self.grade(draft, spec)["checks"][3]["detail"]
        self.assertIn("largest_area(['1' * 2000])", detail)
        self.assertIn("Expected 2000", detail)
        self.assertIn("[truncated]", detail)
        self.assertLessEqual(len(detail.encode("utf-16-le")), 3200)
        spec["cases"][3]["args"][0][0] = "1" * 1000 + "0" + "1" * 999
        changed = self.grade(draft, spec)["checks"][3]["detail"]
        self.assertNotIn("* 2000", changed)
        self.assertIn("preview", changed.lower())


class Editors(BrowserCase):
    def test_download_preserves_learner_names(self):
        self.open("lab:11")
        self.field("code.11").fill(COPY_DRAFT)
        code = self.download("exportCode:11:11").decode()
        self.assertIn(COPY_DRAFT, code.split("# --- Beat Byte checks")[0])
        for text, success in [(code, True), (code.replace("reverse=True", "reverse=False"), False)]:
            result = subprocess.run([sys.executable, "-I", "-"], input=text, text=True,
                                    capture_output=True, timeout=30)
            self.assertEqual(result.returncode, 0 if success else 1, result.stderr)
            self.assertEqual(result.stdout.count("started once"), 1)
            self.assertEqual("7/7 checks passed" in result.stdout, success)

    def test_undo_and_redo_return_only_to_the_search_origin(self):
        self.open("lab:02")
        editor = self.field("code.02")
        editor.fill("kept\nprivate line")
        editor.fill("kept")
        self.action("reference").click()
        self.page.locator("#search").fill("Leadership Principles")
        self.page.locator('#matches [data-go^="book:"]').first.click()
        self.page.go_back()
        expect(self.page.locator("#search")).to_be_visible()
        self.page.keyboard.press("Escape")
        self.action("editUndo:02").click()
        expect(editor).to_have_value("kept\nprivate line")
        self.action("editRedo:02").click()
        expect(editor).to_have_value("kept")
        self.assertNotIn("private line", json.dumps(self.record()))
        self.action("drafts:02:02").click()
        self.action("fresh:02:02:starter").click()
        expect(self.action("editUndo:02")).to_be_disabled()

    def test_wrap_preserves_source_and_editor(self):
        self.open("lab:inbox")
        editor = self.field("code.inbox")
        draft = "from sqlite3 import connect"
        editor.fill(draft)
        self.action("solution:inbox").click()
        pre = self.page.locator("#worked-code")
        code = pre.locator("code")
        original = self.download("exportReference:inbox").decode()
        left = pre.evaluate("el=>el.scrollLeft=100")
        button = self.action("wrapSolution")
        button.press("Enter")
        expect(button).to_have_attribute("aria-pressed", "true")
        self.assertEqual(code.text_content(), original)
        copied = code.evaluate("""el => {
          const selection = getSelection();
          selection.selectAllChildren(el);
          const data = new DataTransfer();
          el.dispatchEvent(new ClipboardEvent("copy", {bubbles:true, cancelable:true, clipboardData:data}));
          selection.removeAllRanges();
          return data.getData("text/plain");
        }""")
        self.assertEqual(copied, original)
        self.assertEqual(pre.evaluate("el=>el.scrollWidth-el.clientWidth"), 0)
        button.press("Enter")
        self.assertEqual(pre.evaluate("el=>el.scrollLeft"), left)
        self.assertEqual(code.text_content(), original)
        expect(editor).to_have_value(draft)

    def hold_worker(self):
        # Hold a trusted result until we explicitly deliver it. No Python runs.
        self.page.add_init_script("""{
          const Native = Worker;
          window.Worker = class {
            constructor(url) {
              if (!String(url).startsWith("worker.js")) return new Native(url);
              window.job = this;
            }
            postMessage(request) {
              this.protocol = request.protocol ?? this.protocol;
              this.request = request;
            }
            send(type, value) {
              this.onmessage({data: {type, value, token: this.request.token,
                                     protocol: this.protocol}});
            }
            pass() {
              this.send("ready");
              const {cases,checks} = this.request.spec;
              this.send("result",{passed:checks,total:checks,issue:"",output:"",
                checks:cases.map(c=>({label:c.label,detail:"",ok:true}))});
            }
            terminate() {}
          };
        }""")

    def test_restored_attempt_keeps_its_recall_status(self):
        self.hold_worker()
        solution = bundled()["labs"]["01"]["solution"]
        review = dict(level=1, when=1, due=2, miss=False, assisted=False)
        data = dict(schema=2, rev=1, route="lab:01", timer=None, events=[], runs=[],
                    reviews={"lab01": review}, v={"code.01": solution})
        self.page.add_init_script(
            f"if (!localStorage.getItem('{KEY}')) "
            f"localStorage.setItem('{KEY}',{json.dumps(json.dumps(data))})")
        self.open("lab:01")

        def switch(mode):
            self.action("drafts:01:01").press("Enter")
            self.action("fresh:01:01:" + mode).press("Enter")

        def run():
            self.action("run:01:01").click()
            self.page.evaluate("job.pass()")
            return self.record()

        switch("blank")
        self.field("code.01").fill(solution + "\n# retrieval")
        switch("prev")
        self.page.reload()
        expect(self.field("code.01")).to_have_value(solution)
        first = run()
        self.assertEqual(first["events"][-1]["kind"], "verification")
        self.assertEqual(first["reviews"]["lab01"], review)
        switch("prev")
        expect(self.field("code.01")).to_have_value(solution + "\n# retrieval")
        second = run()
        self.assertEqual(second["events"][-1]["kind"], "independent")
        self.assertEqual(second["reviews"]["lab01"]["level"], 2)
        self.assertEqual(run()["reviews"]["lab01"], second["reviews"]["lab01"])

    def test_assistance_is_captured_when_run_is_pressed(self):
        self.hold_worker()
        self.open("lab:01")
        editor = self.field("code.01")
        editor.fill(bundled()["labs"]["01"]["solution"])
        editor.press("Control+Enter")
        self.action("labHint:01").click()
        self.page.evaluate("job.pass()")
        record = self.record()
        self.assertFalse(json.loads(record["v"]["check.01"])["assisted"])
        self.assertEqual(record["reviews"]["lab01"]["level"], 1)
        self.action("run:01:01").click()
        self.page.evaluate("job.pass()")
        self.page.reload()
        expect(self.page.locator(".result")).to_contain_text("with requested help")
        record = self.record()
        self.assertTrue(json.loads(record["v"]["check.01"])["assisted"])
        self.assertEqual(record["reviews"]["lab01"]["level"], 0)
        # A stale backup can combine earlier evidence with an interrupted retry.
        # Opening such a record never starts a new interpreter.
        self.page.add_init_script("""{
          const key = "beat-byte.leo.v2";
          const profile = JSON.parse(localStorage.getItem(key));
          profile.v["code.01"] = "# a different draft";
          profile.v["runState.01"] = "stopped";
          localStorage.setItem(key, JSON.stringify(profile));
        }""")
        self.page.reload()
        expect(self.page.locator(".result strong")).to_contain_text("Historical result")
        expect(self.page.locator(".engine")).to_contain_text("Run stopped")
        expect(editor).to_have_value("# a different draft")
        self.assertTrue(self.page.evaluate("!window.job"))
        self.assertEqual(len(self.record()["events"]), len(record["events"]))
