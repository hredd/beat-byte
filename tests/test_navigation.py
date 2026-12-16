"""Interactions crossing screens, transient UI and durable lesson evidence."""

import json
import re
import unittest

from playwright.sync_api import expect

from test_app import BrowserCase, KEY, STORY


class Navigation(BrowserCase):
    def press(self, *commands):
        for cmd in commands:
            self.action(cmd).press("Enter")

    def at(self, dest):
        expect(self.page).to_have_url(self.origin + "#" + dest)

    def seed(self, route, fields=None, reviews=None, events=None):
        # Only the next page load is seeded. Further navigations read real saves.
        data = dict(schema=2, rev=1, route=route, v=fields or {}, runs=[],
                    timer=None, events=events or [], reviews=reviews or {})
        self.page.add_init_script(
            f"if (!sessionStorage.seeded) {{localStorage.setItem('{KEY}',"
            f"{json.dumps(json.dumps(data))}); sessionStorage.seeded='yes'}}")
        self.open(route)
        expect(self.page.locator("main h1")).to_be_visible()
        expect(self.page.locator("#warning")).to_be_hidden()

    def test_mission_navigation_and_parent_chooser(self):
        self.open("play:signal")
        p = self.page
        p.evaluate("window.originalNav=document.querySelector('nav')")
        for name in ("blackout", "inbox", "follow", "signal"):
            self.press("missionPicker")
            p.locator(f'dialog [data-go="play:{name}"]').press("Enter")
            play = p.locator("nav a").first
            expect(play).to_have_attribute("href", "#play:" + name)
            expect(p.locator("nav [aria-current]")).to_have_count(1)
            expect(p.locator("header .brand")).to_have_attribute("href", "#play:" + name)
            play.press("Enter")
            self.at("play:" + name)
            self.assertTrue(p.evaluate("originalNav===document.querySelector('nav')"))
            self.navigate("course")
            play.press("Enter")
            self.at("play:" + name)
        self.press("missionPicker", "practice:missions", "beginner", "backToChooser")
        expect(self.action("beginner")).to_be_focused()
        self.press("backToChooser")
        expect(self.action("practice:missions")).to_be_focused()
        p.keyboard.press("Escape")
        self.navigate("course")
        self.press("beginner")
        expect(self.action("backToChooser")).to_have_count(0)
        self.press("close", "settings", "backup", "backToChooser")
        expect(self.action("backup")).to_be_focused()
        p.keyboard.press("Escape")
        expect(self.action("settings")).to_be_focused()

    def test_search_targets_and_focus(self):
        self.open("course")
        self.press("reference")
        p = self.page
        search = p.locator("#search")
        top = search.bounding_box()["y"]
        for query, route in [("Lab 1", "lab:01"), ("Lab 01", "lab:01"), ("Lab 10", "lab:10"),
                             ("Day 1", "day:1"), ("The Blackout", "play:blackout"),
                             ("Signal Run", "lab:signal")]:
            search.fill(query)
            expect(p.locator("#matches [data-go]").first).to_have_attribute("data-go", route)
        expect(p.locator('#matches [data-go="play:signal"]')).to_contain_text("Open mission")
        for query in ("heap", "heaps", "heapsq", "", "Deliver Results"):
            search.fill(query)
            self.assertLessEqual(abs(search.bounding_box()["y"] - top), 1)
        match = p.locator('#matches [data-principle="Deliver Results"]')
        match.press("Enter")
        expect(p.locator(".principle-target")).to_be_focused()
        expect(p.locator(".principle-target")).to_have_text("Deliver Results")
        p.go_back()
        expect(match).to_be_focused()
        expect(search).to_have_value("Deliver Results")
        p.keyboard.press("Escape")
        self.navigate("course")
        self.open("book:start:3")
        table = p.locator(".table-scroll").first
        expect(table).to_have_attribute("aria-describedby", re.compile("table-cue-"))
        expect(p.locator('article [target="_blank"]').first).to_have_accessible_description(
            re.compile("new tab or window"))
        table.focus()
        p.set_viewport_size({"width": 1280, "height": 860})
        expect(p.locator(".table-cue:visible")).to_have_count(0)
        expect(table).to_be_focused()

    def test_reader_alias_and_invalid_live_hash(self):
        self.open("book:start:1")
        self.assertEqual(self.record()["route"], "book:start:1")
        self.navigate("course")
        self.page.evaluate("location.hash='book:start'")
        self.at("book:start:1")
        title = self.page.title()
        self.navigate("book:start:2")
        expect(self.page.locator("#reader-section")).to_be_focused()
        self.assertNotEqual(title, self.page.title())
        self.page.go_back()
        self.at("book:start:1")
        self.assertEqual(title, self.page.title())
        self.page.go_forward()
        self.at("book:start:2")
        self.open("exam:2")
        self.press("beginMock:2:1")
        self.field("mock2.designscope").fill("unsent rehearsal")
        before = self.record()["timer"]
        self.field("mock2.designscope").evaluate("e=>window.liveDraft=e")
        self.page.evaluate("location.hash='history:8'")
        self.at("exam:2")
        expect(self.page.locator("#unavailable")).to_contain_text("Open Mocks")
        expect(self.field("mock2.designscope")).to_have_value("unsent rehearsal")
        self.assertEqual(self.record()["timer"], before)
        self.page.go_back()
        self.at("exam:2")
        self.assertFalse(self.record()["timer"]["interrupted"])
        self.assertTrue(self.field("mock2.designscope").evaluate("e=>window.liveDraft===e"))

    def test_search_restores_range_and_inner_scroll(self):
        p = self.page
        self.open("lab:01")
        draft = "".join(f"# sample line {n}\n" for n in range(140))
        field = self.field("code.01")
        field.fill(draft)
        before = field.evaluate("""el=>{
            el.setSelectionRange(950,966,'backward')
            el.scrollTop=1400
            return [el.selectionStart,el.selectionEnd,el.selectionDirection,el.scrollTop]
        }""")
        p.keyboard.press("Control+k")
        p.locator("#search").fill("heap")
        p.locator('#matches [data-go^="book:"]').first.press("Enter")
        self.assertEqual(p.evaluate("Object.keys(history.state)"), ["entryID"])
        p.go_back()
        p.keyboard.press("Escape")
        expect(field).to_be_focused()
        self.assertEqual(field.evaluate("el=>[el.selectionStart,el.selectionEnd,el.selectionDirection,el.scrollTop]"),
                         before)
        p.keyboard.insert_text("NEW")
        expect(field).to_have_value(draft[:950] + "NEW" + draft[966:])
        self.press("editUndo:01")
        expect(field).to_have_value(draft)
        p.reload()
        expect(self.action("resumeText")).to_be_visible()
        self.field("why.01").fill("different field")
        expect(self.action("resumeText")).to_have_count(0)

    def test_worksheet_selection_on_close_and_return(self):
        p = self.page
        self.open("notebook:story1")
        draft = "".join(f"line {n:04}\n" for n in range(200))
        field = self.field("n.story1.1")
        field.fill(draft)
        position = "e=>[e.selectionStart,e.selectionEnd,e.selectionDirection,e.scrollTop]"
        field.evaluate("e=>{e.setSelectionRange(500,510,'forward');e.scrollTop=1150}")
        selected = field.evaluate(position)
        self.assertGreater(selected[-1], 0)
        for navigate in [False, True]:
            p.keyboard.press("Control+k")
            p.locator("#search").fill("heap")
            if navigate:
                p.locator('#matches [data-go^="book:"]').first.press("Enter")
                p.go_back()
                expect(p.locator("#search")).to_have_value("heap")
            p.keyboard.press("Escape")
            expect(field).to_be_focused()
            self.assertEqual(field.evaluate(position), selected)
        p.keyboard.insert_text("updated")
        self.assertEqual(self.record()["v"]["n.story1.1"], draft[:500] + "updated" + draft[510:])
        p.keyboard.press("Control+z")
        self.assertEqual(self.record()["v"]["n.story1.1"], draft)

    def test_stage_history_and_pending_picker(self):
        self.open("day:1")
        self.press("phase:2")
        expect(self.page.locator("#solo-question")).to_be_focused()
        self.field("d1.answer").fill("15")
        self.press("phase:4")
        self.navigate("lab:01")
        self.page.locator('[data-go="day:1"][data-phase="0"]').first.press("Enter")
        expect(self.action("phase:0")).to_have_attribute("aria-current", "step")
        self.page.go_back()
        self.page.go_back()
        expect(self.action("phase:4")).to_have_attribute("aria-current", "step")
        self.press("phase:2")
        expect(self.field("d1.answer")).to_have_value("15")
        self.open("notebook:story7")
        picker = self.page.locator("select[data-jump]")
        picker.select_option("notebook:story2")
        self.press("probe:story7")
        expect(picker).to_have_value("notebook:story2")
        expect(self.action("openPage")).to_have_accessible_name(re.compile("Open Story 2"))
        self.at("notebook:story7")
        picker.press("Escape")
        expect(picker).to_have_value("notebook:story7")

    def test_star_challenge_returns_to_the_original_activity(self):
        self.seed("day:23", {"d23.step": "4", "d23.answer": "Keep original", "mission": "follow",
                             "follow.step": "1", "follow.asked": "01"})
        self.navigate("play:follow")
        for key, text in [("decision", "I reduced the rollout."),
                          ("answer", "Capacity constrained both teams."),
                          ("evidence", "One report changed.")]:
            self.field("follow." + key).fill(text)
            self.press("followNext")
        star = self.page.get_by_role("link", name="Try the STAR challenge")
        star.press("Enter")
        self.at("day:23")
        expect(self.action("phase:0")).to_have_attribute("aria-current", "step")
        self.page.go_back()
        expect(star).to_be_visible()
        self.page.go_back()
        expect(self.action("phase:4")).to_have_attribute("aria-current", "step")
        fields = self.record()["v"]
        self.assertEqual(fields["d23.answer"], "Keep original")
        self.assertEqual(fields["follow.evidence"], "One report changed.")

    def test_copied_study_link_and_unqualified_new_tab(self):
        self.seed("lab:01", {"d1.step": "4", "d1.answer": "Earlier writing"})
        link = self.page.locator('[data-go="day:1"][data-phase="0"]').first
        self.assertEqual(link.get_attribute("href"), "#day:1:challenge")
        with self.page.context.new_page() as other:
            for dest, step in [("challenge", 0), ("solo", 2), ("fresh", 3)]:
                other.goto(self.origin + "?copy=" + dest + "#day:1:" + dest)
                expect(other.locator(f'[data-do="phase:{step}"]')).to_have_attribute("aria-current", "step")
                expect(other.locator("#warning")).to_be_visible()
            other.goto(self.origin + "?generic#day:1")
            expect(other.locator('[data-do="phase:4"]')).to_have_attribute("aria-current", "step")
        self.assertEqual(self.record()["v"]["d1.step"], "4")
        self.assertEqual(self.record()["v"]["d1.answer"], "Earlier writing")
        self.page.goto(self.origin + "?direct#day:1:challenge")
        expect(self.action("phase:0")).to_have_attribute("aria-current", "step")
        expect(self.page).to_have_url(self.origin + "?direct#day:1")
        self.assertEqual(self.record()["v"]["d1.step"], "0")

    def test_answer_rotation_and_explanation_retry(self):
        old, new = "A" * 542 + "x", "A" * 542 + "y"
        review = dict(level=0, when=10, due=10, miss=True, assisted=False)
        fields = {"why.v03": new, "previous.why.v03": old, "d23.answer": new, "d23.prior": old}
        self.seed("readiness", fields, {"day23": review, "explainv03": review})
        for skill, current, previous in (("day23", "d23.answer", "d23.prior"),
                                         ("explainv03", "why.v03", "previous.why.v03")):
            self.press("reviewSkill:" + skill)
            backup = json.loads(self.download("protectCopy"))
            self.assertEqual(backup["v"][current], new)
            self.assertEqual(backup["v"][previous], old)
            self.page.keyboard.press("Escape")
            self.page.reload()
            self.assertEqual(self.record()["v"][previous], old)
            self.press("reviewSkill:" + skill, "replaceCopy")
            if skill == "explainv03":
                expect(self.page.locator("#lab-prompt")).to_be_focused()
                self.page.keyboard.press("Tab")
                expect(self.field(current)).to_be_focused()
            expect(self.field(current)).to_have_value("")
            self.field(current).fill("  ")
            self.navigate("readiness")
            self.press("reviewSkill:" + skill)
            self.assertEqual(self.record()["v"][previous], new)
            self.navigate("readiness")

    def test_paste_rejection_preserves_selection_and_saved_value(self):
        p = self.page
        p.context.grant_permissions(["clipboard-read", "clipboard-write"])
        for route, key in (("notebook:story1", STORY), ("lab:01", "code.01")):
            self.open(route)
            field = self.field(key)
            old = "x" * 39994 + "END!"
            field.fill(old)
            field.evaluate("el=>el.setSelectionRange(39994,39998,'backward')")
            p.evaluate("() => navigator.clipboard.writeText('🍀LONGER')")
            p.keyboard.press("Control+v")
            expect(p.locator(".limitMessage").first).to_contain_text("declined")
            self.assertEqual(field.input_value(), old)
            self.assertEqual(field.evaluate("el=>[el.selectionStart,el.selectionEnd]"), [39994, 39998])
            p.evaluate("() => navigator.clipboard.writeText('🍀\\r\\nEND')")
            p.keyboard.press("Control+v")
            expected = "x" * 39994 + "🍀\nEND"
            self.assertEqual(field.input_value(), expected)
            self.assertEqual(self.record()["v"][key], expected)
            p.reload()
            self.assertEqual(field.input_value(), expected)

    def test_variant_pairing_and_missed_skill_choices(self):
        def passed(skill, kind):
            return dict(skill=skill, kind=kind, when=8, outcome="pass", detail="")

        misses = {key: dict(level=0, when=10, due=10, miss=True, assisted=False)
                  for key in ("lab01", "lab15", "lab19", "lab20", "lab21", "inbox6", "black1", "labv20")}
        self.seed("readiness", {"code.v19": "keep this draft"}, misses,
                  [passed("labv01", "independent"), passed("explainv02", "explained")])
        p = self.page
        for name, rule in [("15", "exposed sides"), ("19", "load and item count"),
                           ("20", "max minus min"), ("21", "distinct feeds")]:
            row = p.locator(f'[data-review="lab{name}"]')
            expect(row.locator(f'[data-do="freshVariant:v{name}"]')).to_contain_text(rule)
        expect(p.locator('[data-review="black1"] button')).to_have_count(1)
        expect(p.locator('[data-review="labv20"] button')).to_have_count(1)
        expect(p.locator('[data-review="inbox6"] a')).to_contain_text("Related practice")
        self.press("freshVariant:v19")
        expect(p.locator("#modal")).to_be_visible()
        p.keyboard.press("Escape")
        p.reload()
        expect(p.locator("#next-practice")).to_be_visible()
        self.assertEqual(self.record()["v"]["code.v19"], "keep this draft")
        summary = p.locator("#evidence-review > summary")
        summary.press("Enter")
        variant = p.locator(".variant-evidence")
        expect(variant).to_have_count(1)
        expect(variant).to_contain_text("No explanation self-review yet")
        self.press("explainVariant:v01")
        expect(p.locator("#lab-prompt")).to_be_focused()
        self.field("why.v01").fill("An example and the cost of checking it")
        self.press("compareLab:v01", "reviewLab:v01:yes")
        self.field("code.v01").fill("a changed draft")
        self.navigate("readiness")
        p.reload()
        summary.press("Enter")
        expect(variant).to_contain_text("Past independent pass")
        expect(variant).to_contain_text("Explanation self-reviewed")
        expect(variant).to_contain_text("No result for this draft")
        self.assertEqual(self.record()["reviews"]["lab01"], misses["lab01"])

    def test_explicit_reader_bookmark_and_quiet_relaunch(self):
        self.open("day:4")
        self.press("phase:2")
        self.field("d4.answer").fill("first interval")
        self.page.goto(self.origin + "?direct#book:day-08:3")
        expect(self.page.locator("#reader-section")).to_contain_text("Nearest leaf")
        self.assertEqual(self.record()["route"], "book:day-08:3")
        with self.page.context.new_page() as other:
            other.goto(self.origin + "#book:day-08:0")
            expect(other.locator("#warning")).to_be_visible()
            self.assertEqual(self.record()["route"], "book:day-08:3")
        self.page.goto(self.origin)
        expect(self.page.locator("#reader-section")).to_contain_text("Nearest leaf")
        expect(self.page.locator("#unavailable")).to_have_count(0)
        self.assertEqual(self.record()["v"]["d4.answer"], "first interval")
        self.page.goto(self.origin + "?absent#history:8")
        expect(self.page.locator("#unavailable")).to_contain_text("last activity")
        expect(self.page.locator("#reader-section")).to_contain_text("Nearest leaf")
        self.page.locator('#unavailable a').press("Enter")
        expect(self.page).to_have_url(self.origin + "?absent#mocks")

    def test_reader_preview_preserves_the_mock_checkpoint(self):
        self.open("exam:2")
        self.press("beginMock:2:1")
        self.field("mock2.designscope").fill("Keep the customer scope.")
        deadline = self.record()["timer"]["end"]
        self.page.goto(self.origin + "?link#book:day-08:3")
        expect(self.page.locator("#reader-section")).to_contain_text("Nearest leaf")
        self.page.goto(self.origin)
        expect(self.field("mock2.designscope")).to_have_value("Keep the customer scope.")
        expect(self.page).to_have_url(self.origin + "#exam:2")
        data = self.record()
        self.assertEqual(data["timer"]["end"], deadline)
        self.assertTrue(data["timer"]["interrupted"])
        self.assertNotIn("pos.day-08", data["v"])
        self.page.goto(self.origin + "?link#book:day-08:3")
        self.navigate("book:day-08:2")
        self.page.goto(self.origin)
        expect(self.page).to_have_url(self.origin + "#book:day-08:2")
        self.assertEqual(self.record()["v"]["pos.day-08"], "2")

    def test_review_due_refresh_and_unfinished_work(self):
        p = self.page
        now = p.evaluate("Date.now()")
        review = dict(level=1, due=now + 3600000, when=now-1000, miss=False, assisted=False)
        self.seed("readiness", {"course.last": "19", "d19.a.inspect": "12"}, {"lab01": review})
        expect(p.locator("#next-practice")).to_contain_text("Continue Day 19")
        self.navigate("course")
        self.navigate("day:23")
        self.navigate("readiness")
        expect(p.locator("#next-practice")).to_contain_text("Continue Day 19")
        expect(p.locator("#next-practice")).not_to_contain_text("Continue Day 23")
        target = p.locator('[data-review="lab01"]')
        expect(target).to_contain_text("Scheduled")
        self.press("reference")
        p.locator("#search").fill("heap")
        for offset, count in ((4000000, 1), (0, 0)):
            p.evaluate("""now=>{Date.now=()=>now;window.dispatchEvent(new Event('focus'))}""",
                       now + offset)
            expect(p.locator("#due-count")).to_contain_text(f"{count} due")
            expect(p.locator("#search")).to_have_value("heap")
        p.keyboard.press("Escape")
        p.locator('#next-practice [data-go="day:19"]').press("Enter")
        self.assertEqual(self.record()["v"]["d19.a.inspect"], "12")
        self.press("move:fix:2")
        self.navigate("readiness")
        expect(p.locator("#next-practice")).not_to_contain_text("Continue Day 19")


if __name__ == "__main__":
    unittest.main()
