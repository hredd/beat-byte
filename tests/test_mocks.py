"""Mock interviews, scored evidence, and return paths. Uses disposable browser profiles."""
import json

from playwright.sync_api import expect
from test_app import BrowserCase, KEY


def review(exam=2, scores=None):
    return {"id": exam, "when": 1712345678901, "mode": "Timed", "elapsed": 0,
            "scores": scores or [2] * 6, "body": "response", "fields": {},
            "evidence": "Traced the provider acknowledgment."}


class InterviewCase(BrowserCase):
    def seed(self, route, runs=None, fields=None, locked=None):
        timer = None if locked is None else {
            "id": locked, "end": 1712345678901, "start": 1712345678901,
            "elapsed": 0, "left": 0, "timed": True, "interrupted": False,
            "paused": False, "closed": True,
        }
        data = {"schema": 2, "route": route, "rev": 1, "events": [], "reviews": {},
                "timer": timer, "runs": runs or [], "v": fields or {}}
        self.page.add_init_script(
            f"if (!sessionStorage.seeded) {{localStorage.setItem('{KEY}',"
            f"{json.dumps(json.dumps(data))}); sessionStorage.seeded='yes'}}")
        self.open(route)

    def test_single_judgment_deadline_and_self_paced_overtime(self):
        self.page.clock.install()
        self.open("exam:4")
        self.action("beginMock:4:1").press("Enter")
        expect(self.page.locator(".mock-pace-note")).to_contain_text("One 28-minute clock")
        self.page.clock.fast_forward("00:20:00")
        self.field("attempt.4").fill("Compare release cohorts.")
        self.field("mock4.peer").fill("I asked for a second opinion.")
        self.page.clock.fast_forward("00:08:01")
        expect(self.page.locator("fieldset.rating")).to_have_count(6)
        self.assertTrue(self.record()["timer"]["closed"])
        self.assertIn("mock4.peer", self.record()["v"])
        self.action("discardMock").press("Enter")
        self.action("confirmDiscard").press("Enter")
        self.navigate("exam:0")
        self.action("beginMock:0:0").press("Enter")
        self.page.clock.fast_forward("00:36:00")
        self.field("attempt.0").fill("An empty sequence has length zero.")
        self.assertFalse(self.record()["timer"]["closed"])
        self.assertGreaterEqual(self.record()["timer"]["elapsed"], 36 * 60000)

    def test_unavailable_checks_and_segmented_assessment(self):
        self.page.add_init_script("window.Worker = undefined")
        self.seed("history:0", [review(3, [1] * 10)])
        again = self.page.locator('main a[data-go="exam:3"]')
        expect(again).to_have_count(1)
        expect(again).to_contain_text("downloaded tests")
        again.press("Enter")
        expect(self.page.locator("#mock-runtime")).to_contain_text("worker")
        self.assertIsNone(self.record()["timer"])
        expect(self.page.locator(".editor,.exercise-key")).to_have_count(0)
        self.navigate("history:0")
        self.navigate("exam:4")
        self.assertIsNone(self.record()["timer"])
        self.navigate("readiness")
        expect(self.page.locator("#next-practice")).to_contain_text("First quiet minute")

    def test_zero_then_observation_and_selective_earlier_code(self):
        fields = {f"score.1.{j}": "2" for j in range(10) if j != 8}
        fields.update({"attempt.1": "why " * 10000, "code.mock1p0": "final_a()",
                       "code.mock1p1": "final_b()", "prev.mock1p0": "early_a()",
                       "prev.mock1p1": "early_b()", "hadhelp.mock1p0": "1",
                       "hadhelp.mock1p1": "0"})
        self.seed("exam:1", fields=fields, locked=1)
        save = self.action("saveMock")
        error = self.page.locator("#score-error")
        save.press("Enter")
        zero = self.field("score.1.8").first
        expect(zero).to_be_focused()
        expect(zero).to_have_attribute("aria-describedby", "score-error")
        expect(error).to_contain_text("B · Boundary tests")
        expect(error).to_be_in_viewport()
        zero.press("Space")
        expect(error).to_be_hidden()
        save.press("Enter")
        evidence = self.field("evidence.1")
        expect(evidence).to_be_focused()
        evidence.fill("   ")
        expect(error).to_contain_text("observation")
        evidence.fill("checked " * 4999 + "boundary")
        expect(error).to_be_hidden()
        self.page.locator('[data-omit="mock1p0"]').check()
        save.press("Enter")
        self.page.keyboard.press("Escape")
        self.assertEqual(self.record()["runs"], [])
        self.assertIn("prev.mock1p0", self.record()["v"])
        save.press("Enter")
        self.action("saveMock:omit").press("Enter")
        self.page.reload()
        expect(self.page.locator("main h1")).to_be_visible()
        run, = self.record()["runs"]
        self.assertEqual(run["scores"][8], 0)
        self.assertEqual(run["body"], fields["attempt.1"])
        self.assertEqual(len(run["evidence"]), 40000)
        self.assertEqual(run["fields"], {k: fields[k] for k in (
            "code.mock1p0", "code.mock1p1", "prev.mock1p1", "hadhelp.mock1p1")})
        self.assertNotIn("early_a()", self.page.text_content("main"))
        self.assertIn("early_b()", self.page.text_content("main"))

    def test_failed_retest_keeps_repair_and_replacement_needs_agreement(self):
        scores = [2, 2, 2, 0, 2, 2]
        self.seed("history:0", [review(scores=scores)])
        self.action("repairNote:0").press("Enter")
        self.action("confirmRepair:0:0").press("Enter")
        expect(self.field("repair.0")).to_be_focused()
        self.field("repair.0").fill("Could not trace the write.")
        self.action("confirmRepair:0:0").press("Enter")
        self.page.reload()
        expect(self.page.locator("main")).to_contain_text("Could not trace the write.")
        self.page.locator("[data-mock-repair]").press("Enter")
        expect(self.page.locator(".mock-drill")).to_contain_text("acknowledgment")
        self.navigate("history:0")
        self.action("repairNote:0").press("Enter")
        self.field("retest.draft.0").fill("Traced the durable write.")
        self.action("confirmRepair:0:1").press("Enter")
        self.page.keyboard.press("Escape")
        self.assertEqual(self.record()["v"]["repair.0"], "Could not trace the write.")
        self.action("repairNote:0").press("Enter")
        self.action("confirmRepair:0:1").press("Enter")
        self.action("replaceCopy").press("Enter")
        expect(self.page.locator("[data-mock-repair]")).to_have_count(0)
        data = self.record()
        self.assertEqual(data["v"]["repair.0"], "Traced the durable write.")
        self.assertNotIn("retest.draft.0", data["v"])
        self.assertEqual(data["runs"][0]["scores"], scores)

    def test_sketch_counts_recognized_components_in_earlier_records(self):
        self.open("exam:2")
        self.action("beginMock:2:0").press("Enter")
        self.page.add_init_script("""{
          const key = 'beat-byte.leo.v2'
          const data = JSON.parse(localStorage.getItem(key))
          data.v['mock2.design'] = location.search === '?extra' ? '0'.repeat(21) : '1'.repeat(19)+'X'
          localStorage.setItem(key, JSON.stringify(data))
        }""")
        for query, path in [("extra", "0" * 21), ("unknown", "1" * 19 + "X")]:
            self.page.goto(self.origin + "?" + query + "#exam:2")
            flow = self.page.locator("#design-flow")
            count = 20 if query == "extra" else 19
            expect(flow.locator("li")).to_have_count(count)
            expect(flow).to_contain_text("Back up the original")
            self.assertEqual(self.record()["v"]["mock2.design"], path)
            self.assertEqual(self.page.locator("#design-limit").is_visible(), count == 20)
            self.action("designNode:2:2").press("Enter")
            expect(flow.locator("li")).to_have_count(20)
            after = path if count == 20 else "1" * 19 + "2"
            self.assertEqual(self.record()["v"]["mock2.design"], after)
            self.action("designUndo:2").press("Enter")
            expect(flow.locator("li")).to_have_count(19)
            expect(self.page.locator("#design-limit")).to_be_hidden()

    def test_sketch_limit_undo_and_expiry_elsewhere(self):
        self.page.clock.install()
        self.open("exam:7")
        self.action("beginMock:7:1").press("Enter")
        add = self.action("designNode:7:0")
        add.evaluate("el => {for(let i=0;i<19;i++)el.click()}")
        add.press("Enter")
        self.page.keyboard.press("Enter")
        expect(add).to_be_focused()
        expect(add).to_have_css("outline-style", "solid")
        expect(self.page.locator("#design-limit")).to_be_visible()
        expect(self.page.locator("#design-flow li")).to_have_count(20)
        self.page.keyboard.press("Tab")
        expect(self.action("designUndo:7")).to_be_focused()
        self.page.keyboard.press("Enter")
        expect(self.page.locator("#design-limit")).to_be_hidden()
        self.action("designNode:7:2").press("Enter")
        self.navigate("mocks")
        link = self.page.locator("#mock-pace a")
        link.focus()
        self.page.clock.fast_forward("01:00:00")
        expect(link).to_be_focused()
        expect(link).to_contain_text("Review attempt")
        self.page.keyboard.press("Enter")
        expect(self.action("saveMock")).to_be_visible()
        expect(self.page.locator(".diagram-flow li")).to_have_count(20)
        self.assertEqual(self.record()["v"]["mock7.design"], "0" * 19 + "2")

    def test_mixed_history_returns_to_original_number(self):
        self.seed("exam:2", [review() if i % 2 else review(4, [1] * 6) for i in range(52)])
        links = self.page.locator("#attempt-list a")
        self.assertLess(links.count(), 26)
        self.action("attemptPage:oldest").press("Enter")
        first = self.page.locator('#attempt-list [data-go="history:1"]')
        first.press("Enter")
        expect(self.page.locator("main")).to_contain_text("Attempt history · 02")
        self.page.go_back()
        expect(first).to_be_focused()
        self.action("attemptPage:all").press("Enter")
        self.assertEqual(links.evaluate_all("xs=>xs.map(x=>x.dataset.go)"),
                         [f"history:{i}" for i in range(51, 0, -2)])
