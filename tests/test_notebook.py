"""Private worksheet, rehearsal and interview preparation regressions."""

import ast
import json

from playwright.sync_api import expect
from test_app import BrowserCase, KEY


class Notebook(BrowserCase):
    def seed(self, route, values):
        self.open("notebook")
        record = dict(schema=2, rev=1, route=route, v=values, events=[], reviews={}, runs=[], timer=None)
        self.page.evaluate("""([key,record]) => {
            localStorage.setItem(key, JSON.stringify(record))
            history.replaceState(null, '', '#'+record.route)
        }""", [KEY, record])
        self.page.reload()
        expect(self.page.locator("main h1")).to_be_visible()

    def press(self, *actions):
        for name in actions:
            self.action(name).press("Enter")

    def test_third_probe_preserves_both_saved_pairs(self):
        first, second = ("Same beginning " * 40 + suffix for suffix in ("First end", "Second end"))
        self.seed("play:follow", {"follow.step": "1", "rehearsal.story1": "Keep attached",
                                  "follow.answer.8": "Keep separate"})
        for i, choice in enumerate(["We fixed our pipeline", "I reduced wait by 3 minutes",
                                    "I opposed more workers"]):
            self.field("follow.decision").fill(choice)
            self.press("followNext")
            if i == 2:
                break
            if i:
                self.press("switchProbe:new")
            self.field("follow.answer").fill([first, second][i])
            self.press("followBack")
        before = self.record()["v"]
        self.assertEqual(before["follow.answerPrevious"], first)
        self.assertEqual(before["follow.answer"], second)
        for action in ("switchProbe:reuse", "switchProbe:new"):
            self.press(action)
            dialog = self.page.locator("dialog[open]")
            self.assertEqual(dialog.count(), 1, "guard a distinct earlier question before rotation")
            expect(dialog).to_contain_text(before["follow.answerPreviousQuestion"])
            self.page.keyboard.press("Escape")
            self.page.reload()
            expect(self.action("switchProbe:new")).to_be_visible()
            self.assertEqual(before, self.record()["v"])
        self.press("followBack")
        self.field("follow.decision").fill("We fixed our pipeline")
        self.press("followNext")
        self.page.get_by_text("Earlier draft for this question").press("Enter")
        self.press("switchProbe:restore")
        expect(self.field("follow.answer")).to_have_value(first)
        after = self.record()["v"]
        for suffix in ("", "Question"):
            self.assertEqual(after["follow.answer"+suffix], before["follow.answerPrevious"+suffix])
            self.assertEqual(after["follow.answerPrevious"+suffix], before["follow.answer"+suffix])
        self.assertEqual(after["follow.answer.8"], "Keep separate")
        self.assertEqual(after["rehearsal.story1"], "Keep attached")

    def test_scripted_questions_and_private_attachment(self):
        self.seed("play:follow", {"follow.step": "1", "n.story8.0": "\n  📼 Update\nPersonal context"})
        stories = self.field("follow.story")
        stories.select_option("8")
        self.assertNotIn("Personal context", stories.text_content())
        expect(stories.locator("option:checked")).to_have_text("Story 8 · 📼 Update")
        self.field("follow.decision.8").fill("I tried out Python 3.12.")
        self.press("followNext")
        expect(self.page.locator(".objective")).to_contain_text("Is that a measured result?")
        self.field("follow.answer.8").fill("No measured result for Python 3.12.")
        self.press("followNext")
        expect(self.page.locator(".objective")).to_contain_text("Uncertainty")
        self.field("follow.evidence.8").fill("We observed a change.")
        self.press("followNext", "saveFollow")
        attached = self.record()["v"]["rehearsal.story8"]
        expect(self.page.locator("main .notice").filter(has_text="Rehearsal added to Story 8")).to_be_visible()
        transcript = self.page.locator("#attached-rehearsal")
        expect(transcript.locator("pre")).to_be_hidden()
        self.press("viewTranscript")
        expect(transcript.locator("summary")).to_be_focused()
        self.assertEqual(transcript.locator("code").text_content(), attached)
        self.press("useStory:story8")
        self.field("follow.decision.8").fill("We made a different choice")
        self.navigate("notebook")
        expect(self.page.locator("main [data-go='notebook:story8']")).to_contain_text("Different draft")
        self.navigate("notebook:story8")
        self.press("resumeFollow:story8")
        expect(self.page.locator(".objective")).to_contain_text("Your turn")
        self.press("followNext")
        expect(self.action("switchProbe:new")).to_be_visible()
        self.assertEqual(self.record()["v"]["rehearsal.story8"], attached)

    def test_probe_cycle_and_staged_destination(self):
        self.page.set_viewport_size({"width": 320, "height": 640})
        for name, count in [("story", 6), ("design", 5)]:
            sheet = name + "1"
            self.open("notebook:" + sheet)
            self.page.evaluate("document.documentElement.style.fontSize = '32px'")
            switch = self.page.locator("select[data-jump]")
            switch.select_option("notebook:" + name + "2")
            if name == "story":
                self.field("n.story1.0").fill("\n  New title\nPrivate context")
                self.assertEqual(switch.locator("option").first.inner_text(), "Story 1 · New title")
            self.field("probeNote." + sheet + ".0").fill("First response")
            for index, direction in [(count - 1, "previousProbe"), (0, "probe")]:
                self.press(direction + ":" + sheet)
                question = self.page.locator("#probe-heading")
                expect(question).to_be_focused()
                expect(question).to_contain_text(f"Question {index+1} of {count}")
                self.assertGreaterEqual(question.bounding_box()["y"], 0)
                self.page.keyboard.press("Tab")
                answer = self.field(f"probeNote.{sheet}.{index}")
                expect(answer).to_be_focused()
                expect(answer).to_have_attribute("aria-describedby", "probe-heading")
                expect(switch).to_have_value("notebook:" + name + "2")
                if index:
                    answer.fill("Last response")
                else:
                    expect(answer).to_have_value("First response")
            self.page.reload()
            self.press("notesExport")
            notes = self.download("downloadNotes").decode()
            self.assertIn("First response", notes)
            self.assertIn("Last response", notes)

    def test_only_the_launched_worksheet_is_exported(self):
        self.seed("notebook:daily1", {"n.daily1.0": "Day one", "n.daily10.0": "Day ten",
                                      "next.1": "Keep studying", "n.story8.1": "Private story",
                                      "probeNote.design6.3": "Design prompt",
                                      "n.final.0": "Invitation", "phone.4": "Phone notes"})
        self.page.locator("select[data-jump]").select_option("notebook:daily10")
        self.press("notesExport")
        expect(self.page.locator("#modal")).to_contain_text("This worksheet")
        expect(self.page.locator("#include-logistics")).to_have_count(0)
        text = self.download("downloadNotes").decode()
        self.assertIn("Day one", text)
        self.assertIn("Keep studying", text)
        for other in ["Day ten", "Private story", "Design prompt", "Invitation", "Phone notes"]:
            self.assertNotIn(other, text)
        for include in [True, False]:
            self.press("notesExport", "notesScope:all")
            box = self.page.locator("#include-logistics")
            expect(box).not_to_be_checked()
            if include:
                box.check()
            text = self.download("downloadNotes").decode()
            self.assertEqual("Invitation" in text, include)
            for marker in ["Day ten", "Private story", "Design prompt", "Phone notes"]:
                self.assertIn(marker, text)
        self.press("backup")
        self.assertEqual(json.loads(self.download("backupExport"))["v"]["n.final.0"], "Invitation")

    def test_short_answers_keep_their_own_questions(self):
        self.seed("day:1", {"d2.answer": "Earlier answer"})
        prompts = []
        for action, key in [("phase:2", "answer"), ("phase:3", "why"), ("freshTwist", "alt")]:
            self.press(action)
            heading = self.page.locator(".active-lesson h2").first
            # The live phase announcement is separate from the question in exports.
            label = heading.locator(":scope > .sr").text_content()
            prompt = heading.text_content().removeprefix(label)
            self.assertTrue(prompt.strip())
            prompts.append(prompt)
            self.field("d1." + key).fill("10")
        self.navigate("notebook")
        self.assertEqual(len(set(prompts)), 3)
        self.press("notesExport")
        text = self.download("downloadNotes").decode()
        for prompt in prompts:
            self.assertIn(prompt + "\nYour response\n10\n", text)
        self.page.locator("#reflections > summary").press("Enter")
        old = self.page.locator("#reflections pre").filter(has_text="Earlier answer")
        self.assertIn("Earlier response", old.evaluate("el=>el.previousElementSibling.textContent"))
        before = self.record()
        self.page.locator('#reflections [data-go="day:1"][data-fresh="1"]').press("Enter")
        expect(self.field("d1.alt")).to_have_value("10")
        self.page.go_back()
        expect(old).to_be_visible()
        self.assertEqual(before["events"], self.record()["events"])

    def test_saved_practice_is_separate_from_worksheet_counts(self):
        self.seed("readiness", {"probeNote.design6.1": "A saved answer", "probe.design6": "4",
                                "rehearsal.story8": "An attached transcript", "follow.decision.7": "Draft only",
                                "rehearsal.story6": " \n ", "probeNote.design4.0": "\t"})
        evidence = self.page.locator("#evidence-review")
        evidence.locator(":scope > summary").press("Enter")
        for total in (6, 8):
            expect(evidence).to_contain_text(f"0 of {total} worksheets started")
        expect(evidence.locator('[data-do="viewTranscript:story6"], [data-do="savedProbe:design4"]')).to_have_count(0)
        self.press("savedProbe:design6")
        expect(self.page.locator("#probe-heading")).to_be_focused()
        expect(self.field("probeNote.design6.1")).to_have_value("A saved answer")
        self.page.go_back()
        self.press("viewTranscript:story8")
        expect(self.page.locator("#attached-rehearsal summary")).to_be_focused()
        expect(self.page.locator("#attached-rehearsal code")).to_have_text("An attached transcript")
        self.page.go_back()
        expect(self.action("resumeFollow:story7")).to_be_visible()

    def test_day_29_phone_cases_and_field_link(self):
        self.open("phone")
        self.press("phoneStep:3", "focus:25:29")
        deadline = self.record()["v"]["focus.end"]
        self.field("phone.3").fill("Reason out loud")
        for section in (1, 2, 3):
            self.navigate(f"book:day-29:{section}")
            expect(self.page.locator("article details[open]")).to_have_count(0)
            self.page.go_back()
            expect(self.field("phone.3")).to_have_value("Reason out loud")
            self.assertEqual(self.record()["v"]["focus.end"], deadline)
        self.press("phoneStep:1")
        expect(self.page.locator("#phone-cue")).to_be_focused()
        self.field("phone.4").fill("Ask about customers")
        self.press("logistics")
        expect(self.field("n.final.0")).to_be_focused()
        self.page.go_back()
        expect(self.field("phone.4")).to_have_value("Ask about customers")
        self.assertEqual(self.record()["v"]["focus.end"], deadline)

    def test_assigned_workshop_steps_and_python_literal(self):
        lessons = [(3, 3), (7, 2), (13, 2), (16, 3), (17, 3), (19, 4),
                   (21, 2), (25, 3), (23, 3), (29, 4)]
        for index, (day, part) in enumerate(lessons):
            section = 1 + index // 2
            self.open(f"book:day-{day:02}:{part}")
            milestone = self.page.locator(f'article [data-go="book:workshop:{section}"]')
            milestone.press("Enter")
            self.assertEqual(self.record()["v"]["pos.workshop"], str(section))
            self.page.go_back()
            expect(milestone).to_be_focused()
        self.open("book:day-14:1")
        literal = self.page.locator("article code").filter(has_text="[2, -2, 2]").first
        values = ast.literal_eval(literal.inner_text())
        self.assertEqual(sum(sum(values[i:j]) == 2 for i in range(3) for j in range(i+1, 4)), 3)
