"""Practice checks use isolated profiles and synthetic answers only."""
import json
from playwright.sync_api import expect
from test_app import BrowserCase


class Study(BrowserCase):
    def test_different_twist_requires_confirmation_before_grading(self):
        self.open("day:4")
        self.action("phase:3").click()
        other = self.field("d4.alt")
        prefix = "x" * 320
        self.action("freshTwist").click()
        for index in range(2):
            other.fill(prefix + str(index))
            self.action("freshTwist").click()
            self.field("d4.why").fill("original " + str(index))
            self.action("seeTwist").click()
            before = self.record()
            self.action("rateTwist:no").click()
        self.assertEqual(self.record()["events"], before["events"])
        self.page.keyboard.press("Escape")
        self.page.reload()
        self.assertEqual(self.record()["v"]["d4.prior.alt"], prefix + "0")
        self.assertEqual(self.record()["v"]["d4.alt"], prefix + "1")
        self.action("rateTwist:no").click()
        self.page.get_by_role("button", name="Replace earlier copy").click()
        self.assertEqual(len(self.record()["events"]), 2)
        self.assertEqual(self.record()["v"]["d4.prior.alt"], prefix + "1")
        expect(other).to_have_value("")

    def test_repeated_placement_offers_all_four_drafts(self):
        self.open("place")
        for name in ("first", "second"):
            self.field("code.baseline").fill("# " + name + " previous")
            self.action("drafts:baseline:baseline").click()
            self.action("fresh:baseline:baseline:blank").click()
            self.field("code.baseline").fill("# " + name + " current")
            self.action("placeReset").click()
            if name == "first":
                self.action("placeStart").click()
        option = self.page.locator("dialog [data-do=placementBackup]")
        self.assertEqual(option.count(), 1)
        backup = json.loads(self.download("placementBackup"))
        for key, value in (("prev", "previous"), ("code", "current")):
            self.assertEqual(backup["v"][key + ".baseline"], "# second " + value)
            self.assertEqual(backup["v"]["place.prior." + key + ".baseline"], "# first " + value)
        self.page.keyboard.press("Escape")
        self.page.reload()
        expect(self.field("code.baseline")).to_have_value("# second current")

    def test_edit_one_self_rating_without_starting_the_mock(self):
        self.open("place")
        self.action("placeNext:no").press("Enter")
        for i in (1, 2):
            self.field("place.note" + str(i)).fill("saved " + str(i))
            self.action("showPlacement").press("Enter")
            self.action("placeNext:yes").press("Enter")
        title = self.page.locator("main h1")
        expect(title).to_have_text("Start with Day 1")
        for action in ("cancelRating", "placeNext:yes"):
            self.page.get_by_text("Review ratings", exact=True).press("Enter")
            self.action("reviewRating:0").press("Enter")
            if action == "cancelRating":
                self.action("showPlacement").press("Enter")
            self.action(action).press("Enter")
            if action == "cancelRating":
                expect(title).to_have_text("Start with Day 1")
        expect(title).to_have_text("Start with Day 7")
        self.navigate("exam:0")
        expect(self.action("beginMock:0:1")).to_be_visible()
        final = self.record()
        self.assertIsNone(final["timer"])
        self.assertEqual(final["reviews"], {})
        self.assertEqual(final["v"]["help.baseline"], "1")
        self.assertEqual(final["v"]["place.note2"], "saved 2")

    def test_practice_expiry_leaves_the_resume_note_selected(self):
        self.page.clock.install()
        self.open("session:13")
        start = self.action("focus:15:13")
        start.press("Enter")
        expect(self.page.locator("#practice-end")).to_be_focused()
        note = self.field("next.13")
        note.fill("Remember the first case")
        note.evaluate("e => e.setSelectionRange(3, 8)")
        self.page.clock.fast_forward("00:15:01")
        expect(self.page.locator("#pace")).to_have_text("Time reached")
        expect(note).to_be_focused()
        self.assertEqual(note.evaluate("e => [e.selectionStart, e.selectionEnd]"), [3, 8])
        expect(start).to_contain_text("Restart")
        start.press("Enter")
        expect(self.page.locator("#practice-end")).to_be_focused()
        self.page.keyboard.press("Enter")
        expect(start).to_be_focused()
        expect(note).to_have_value("Remember the first case")
        self.assertEqual(self.record()["events"], [])

    def test_check_syntax_before_grading(self):
        self.open("day:26")
        times = self.field("d26.a.times")
        for value in [",3,5", "0,,3,5", "0 0 5", "99999 100000 100001"]:
            times.fill(value)
            self.action("move:test").click()
            self.assertEqual(self.record()["events"], [])
        times.fill("0, 3  5")
        self.action("move:test").click()
        self.assertEqual(self.record()["events"][-1]["outcome"], "pass")
        self.open("day:15")
        self.action("phase:2").click()
        answer = self.field("d15.answer")
        answer.fill("40 successes")
        self.action("checkSolo").click()
        self.assertNotIn("day15", self.record()["reviews"])
        expect(answer).to_be_focused()
        answer.fill("40 failures")
        self.action("checkSolo").click()
        self.assertEqual(self.record()["events"][-1]["kind"], "independent")

    def test_inspection_and_experiment_require_evidence(self):
        self.open("day:19")
        for command in ("inspect:0", "inspect:1", "fix:2", "fix:3"):
            self.action("move:" + command).click()
        self.assertEqual(self.record()["events"], [])
        for command in ("inspect:2", "fix:0", "fix:2"):
            self.action("move:" + command).click()
        self.open("day:25")
        for command in ("test", "experiment:0", "test", "metric:0", "track:0"):
            self.action("move:" + command).click()
        self.assertEqual(self.record()["v"]["d25.a.metric"], "0")
        self.action("move:track:1").click()
        self.assertNotIn("d25.a.metric", self.record()["v"])
        self.action("move:test").click()
        self.assertEqual([e["outcome"] for e in self.record()["events"]], ["miss", "pass"])

    def test_refresh_prompt_absorbs_repeated_enter(self):
        self.open("day:20")
        self.action("move:gate:1").press("Enter")
        self.page.keyboard.press("Enter")
        self.assertEqual(self.record()["events"], [])
        expect(self.page.locator(":focus")).to_contain_text("Generation 5")
        self.action("phase:1").press("Enter")
        self.action("walk").press("Enter")
        self.action("walk:back").press("Enter")
        expect(self.action("walk")).to_be_focused()
        self.page.keyboard.press("Enter")
        self.assertTrue(self.page.url.endswith("#day:20"))
