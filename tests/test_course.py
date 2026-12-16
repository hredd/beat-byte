"""End-to-end checks for challenge retries, evidence and scoped clinic controls."""
from playwright.sync_api import expect

from test_app import BrowserCase


class Course(BrowserCase):
    def test_previous_writing_survives_an_empty_retry(self):
        self.open("day:29")
        self.action("move:skip").press("Enter")
        self.field("d29.a.intro").fill("My introduction")
        self.action("move:continue").press("Enter")
        self.field("d29.a.phone").fill("Check the endpoints")
        self.action("move:no").press("Enter")
        for _ in range(2):
            self.action("restartDay").press("Enter")
        self.page.reload()
        expect(self.action("move:skip")).to_be_visible()
        self.page.locator("#previous-activity summary").click()
        self.action("restoreActivity").click()
        self.action("move:skip").click()
        expect(self.field("d29.a.intro")).to_have_value("My introduction")
        self.action("move:continue").click()
        expect(self.field("d29.a.phone")).to_have_value("Check the endpoints")
        self.assertNotIn("d29.solved", self.record()["v"])

    def test_edit_clears_the_trace_and_keeps_the_first_click(self):
        self.open("day:26")
        times = self.field("d26.a.times")
        times.fill("1 3 6")
        self.action("move:test").click()
        expect(self.action("move:test")).to_be_disabled()
        times.fill("1 8 20")
        expect(times).to_be_focused()
        expect(self.page.locator("#activity-trace")).to_have_count(0)
        self.page.reload()
        expect(times).to_have_value("1 8 20")
        self.action("move:test").click()
        self.assertEqual(self.record()["events"][-1]["outcome"], "miss")
        self.assertNotIn("d26.solved", self.record()["v"])

    def test_clinic_reset_is_scoped_and_capacity_requires_rechecking(self):
        self.open("clinic:trie")
        self.action("allocate:3").click()
        self.open("clinic:capacity")
        for _ in range(3):
            self.action("cap:-1").click()
        self.action("tryCap").click()
        self.open("clinic:greedy")
        self.action("clinicReset").click()
        self.page.reload()
        expect(self.action("clinicReset")).to_be_visible()
        values = self.record()["v"]
        self.assertEqual(values["clinic.trieIndex"], "1")
        self.assertEqual(values["clinic.capacity"], "1")
        self.open("clinic:capacity")
        self.action("cap:-1").click()
        self.assertNotIn("clinic.capacity", self.record()["v"])
        self.assertIn("cliniccapacity", self.record()["reviews"])

    def test_editing_a_correction_reopens_the_challenge_in_readiness(self):
        self.open("day:26")
        times = self.field("d26.a.times")
        for value in ["1 8 20", "1 3 6"]:
            times.fill(value)
            self.action("move:test").click()
        expect(self.page.locator("#challenge-result")).to_contain_text("Challenge corrected")
        times.fill("1 8 20")
        self.open("readiness")
        expect(self.page.locator("#next-practice")).to_contain_text("correct the Challenge")
        self.action("reviewSkill:day26").click()
        expect(times).to_have_value("1 8 20")
        self.assertEqual([e["outcome"] for e in self.record()["events"]], ["miss", "pass"])
        times.fill("1 3 6")
        self.action("move:test").click()
        self.open("readiness")
        expect(self.page.locator("#next-practice")).to_contain_text("Challenge corrected")
        self.action("reviewSkill:day26").click()
        expect(self.field("d26.answer")).to_be_visible()

    def test_challenge_correction_keeps_independent_practice_due(self):
        self.open("day:1")
        for command in ("run", "lo", "hi", "run"):
            self.action("move:" + command).press("Enter")
        self.assertEqual(self.record()["reviews"]["day1"]["level"], 0)
        self.open("readiness")
        expect(self.page.locator("#next-practice")).to_contain_text("Challenge corrected")
        self.action("reviewSkill:day1").click()
        self.field("d1.answer").fill("10")
        self.action("checkSolo").click()
        result = self.record()
        self.assertNotIn("d1.corrected", result["v"])
        self.assertEqual(result["reviews"]["day1"]["level"], 1)
        self.assertEqual([e["outcome"] for e in result["events"]], ["miss", "pass", "pass"])
