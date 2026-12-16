"""Browser regressions. Run with python3 -m unittest discover -s tests -v."""

import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import shutil
from threading import Thread
import unittest

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
KEY = "beat-byte.leo.v2"
STORY = "n.story1.0"


class StaticSite(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


class BrowserCase(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        serve = functools.partial(StaticSite, directory=str(ROOT))
        site = ThreadingHTTPServer(("127.0.0.1", 0), serve)
        Thread(target=site.serve_forever, daemon=True).start()
        cls.addClassCleanup(site.server_close)
        cls.addClassCleanup(site.shutdown)
        cls.origin = f"http://127.0.0.1:{site.server_port}/"
        engine = sync_playwright().start()
        cls.addClassCleanup(engine.stop)
        path = os.environ.get("CHROMIUM_EXECUTABLE") or shutil.which("chromium")
        cls.browser = engine.chromium.launch(executable_path=path)
        expect.set_options(timeout=12000)
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        self.errors = []
        context = self.browser.new_context(viewport={"width": 390, "height": 844})
        self.addCleanup(context.close)
        self.page = context.new_page()
        self.page.on("pageerror", lambda error: self.errors.append(error))

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def open(self, route):
        self.page.goto(self.origin + "#" + route)
        expect(self.page.locator("main h1")).to_be_visible()

    def action(self, name):
        return self.page.locator(f'[data-do="{name}"]:visible').first

    def navigate(self, destination):
        self.page.locator(f'[data-go="{destination}"]:visible').first.press("Enter")

    def field(self, name):
        return self.page.locator(f'[data-field="{name}"]')

    def record(self):
        return self.page.evaluate("key => JSON.parse(localStorage.getItem(key))", KEY)

    def download(self, action):
        with self.page.expect_download() as download:
            self.action(action).click()
        return download.value.path().read_bytes()


class BeatByte(BrowserCase):
    def test_terminal_and_guide_preserve_the_flight(self):
        self.open("play:signal")
        for hop in "CDF":
            self.action("fly:" + hop).press("Enter")
        expect(self.page.locator(".brief .guide")).to_contain_text("Undo")
        self.action("routeReset").click()
        self.action("fly:B").click()
        self.action("practice").click()
        self.navigate("book:start:1")
        expect(self.page.locator("article [data-go]")).to_have_count(4)
        self.navigate("play:signal")
        self.assertEqual(self.record()["v"]["sig.path"], "AB")
        self.action("fly:F").click()
        expect(self.action("sigNext")).to_be_visible()

    def test_search_paging_and_history_identity(self):
        self.open("course")
        self.action("reference").press("Enter")
        search = self.page.locator("#search")
        links = self.page.locator("#matches a")
        for term, route in [("STAR", "book:day-23:0"), ("Lab 01", "lab:01"),
                            ("Signal Run", "lab:signal")]:
            search.fill(term)
            expect(links.first).to_have_attribute("data-go", route)
        search.fill("S")
        expect(links).to_have_count(20)
        for _ in range(11):
            self.action("moreMatches").press("Enter")
        expect(links).to_have_count(234)
        expect(self.action("moreMatches")).to_have_count(0)
        match = self.page.locator('#matches [data-go="book:day-22:2"]').last
        title = match.inner_text()
        match.press("Enter")
        self.page.go_back()
        expect(match).to_be_focused()
        self.assertEqual(match.inner_text(), title)
        search.fill("unpublished-private-test")
        expect(links).to_have_count(0)
        self.page.keyboard.press("Escape")
        self.assertNotIn("unpublished-private-test", json.dumps(self.record()))
        expect(self.action("reference")).to_be_focused()

    def test_result_on_the_current_page_has_its_own_back_entry(self):
        self.open("course")
        self.open("book:day-22:2")
        self.action("reference").press("Enter")
        search = self.page.locator("#search")
        search.fill("Leadership Principles")
        match = self.page.locator('#matches [data-go="book:day-22:2"]').last
        title = match.inner_text()
        match.press("Enter")
        expect(search).to_have_count(0)
        self.page.go_back()
        expect(search).to_have_value("Leadership Principles")
        expect(match).to_be_focused()
        self.assertEqual(match.inner_text(), title)
        self.page.go_forward()
        expect(self.page.locator("main h1")).to_be_focused()
        expect(search).to_have_count(0)

    def test_back_uses_the_catalog_link_even_when_resume_appears(self):
        self.open("course")
        self.field("course.filter").select_option("3")
        day = self.page.locator('.catalog [data-go="day:26"]')
        day.scroll_into_view_if_needed()
        y = day.bounding_box()["y"]
        day.press("Enter")
        self.page.go_back()
        expect(self.field("course.filter")).to_have_value("3")
        expect(day).to_be_focused()
        self.assertAlmostEqual(day.bounding_box()["y"], y, delta=2)
        self.page.go_forward()
        expect(self.page.locator("#main")).to_have_class("wrap view-day")

    def test_topic_picker_identifies_the_page_before_navigation(self):
        self.page.set_viewport_size({"width": 320, "height": 640})
        self.open("quick:1")
        self.page.evaluate("document.documentElement.style.fontSize = '32px'")
        picker = self.page.locator("select[data-jump]")
        action = self.action("openPage")
        before = self.page.evaluate("history.length")
        picker.select_option("quick:16")
        expect(action.locator(".jump-target")).to_be_visible()
        expect(action).to_have_accessible_name("Open Day 16 · APIs & indexes")
        self.assertTrue(self.page.url.endswith("#quick:1"))
        picker.press("Escape")
        expect(picker).to_have_value("quick:1")
        expect(action).to_have_accessible_name("Open Day 1 · Python & boundaries")
        picker.select_option("quick:16")
        picker.press("Tab")
        expect(action).to_be_focused()
        action.press("Enter")
        self.assertTrue(self.page.url.endswith("#quick:16"))
        self.assertEqual(self.page.evaluate("history.length"), before + 1)
        self.assertTrue(self.page.evaluate("document.documentElement.scrollWidth === innerWidth"))

    def test_explicit_navigation_and_private_exports(self):
        self.open("notebook:story1")
        draft = "\n\n  <b>literal draft</b>"
        self.field(STORY).fill(draft)
        switch = self.page.locator("select[data-jump]")
        switch.press("ArrowDown")
        self.assertTrue(self.page.url.endswith("#notebook:story1"))
        switch.press("Escape")
        expect(switch).to_have_value("notebook:story1")
        switch.select_option("notebook:story6")
        self.action("openPage").click()
        self.page.go_back()
        expect(self.field(STORY)).to_have_value(draft)
        self.open("notebook:final")
        self.field("n.final.0").fill("invitation-marker")
        self.open("notebook")
        for include in [True, False]:
            self.action("notesExport").click()
            box = self.page.locator("#include-logistics")
            expect(box).not_to_be_checked()
            if include:
                box.check()
            text = self.download("downloadNotes").decode()
            self.assertEqual("invitation-marker" in text, include)
            self.assertIn(draft, text)
        self.page.locator("main [data-do=backup]").click()
        backup = self.download("backupExport")
        self.assertEqual(json.loads(backup)["v"]["n.final.0"], "invitation-marker")
        self.page.locator("#importFile").set_input_files(
            {"name": "selected.json", "mimeType": "application/json", "buffer": backup}
        )
        expect(self.page.locator(".backup-source")).to_contain_text("selected.json")
        expect(self.page.locator("#modal-title")).to_be_focused()
        self.action("cancelImport").press("Enter")
        self.page.reload()
        self.open("notebook:story1")
        expect(self.field(STORY)).to_have_value(draft)

    def test_placement_preserves_personal_notes(self):
        self.open("notebook:base")
        self.field("n.base.0").fill("keep this")
        self.open("place")
        expect(self.action("placeNext:yes")).to_have_count(0)
        for answer in ["yes", "no", "yes"]:
            self.action("showPlacement").click()
            self.action("placeNext:" + answer).click()
        expect(self.page.locator("h1")).to_contain_text("Day 17")
        self.action("placeReset").click()
        self.action("placeStart").click()
        expect(self.action("placeNext:yes")).to_have_count(0)
        self.open("notebook:base")
        expect(self.field("n.base.0")).to_have_value("keep this")

    def test_day_deadline_requires_a_choice(self):
        self.open("day:18")
        self.action("move:try").press("Enter")
        self.assertNotIn("d18.solved", self.record()["v"])
        self.action("move:delay:2").click()
        expect(self.page.locator(".budget-total")).to_contain_text("80 ms over")
        self.action("move:delay:1").click()
        self.action("move:timeout:2").click()
        expect(self.page.locator(".budget-total")).to_contain_text("20 ms spare")
        self.action("move:try").press("Enter")
        expect(self.page.locator("#challenge-result")).to_be_focused()
        self.assertEqual(self.record()["v"]["d18.solved"], "1")

    def test_editor_selection_undo_and_fresh_draft(self):
        self.open("lab:01")
        editor = self.field("code.01")
        draft = "\n\nx = 1\ny = 2\nz = 3"
        editor.fill(draft)
        editor.evaluate("el => el.setSelectionRange(2, 14, 'backward')")
        self.action("indent:in:01").click()
        expect(editor).to_have_value("\n\n    x = 1\n    y = 2\nz = 3")
        self.assertEqual(editor.evaluate("el => el.selectionDirection"), "backward")
        self.action("indent:out:01").click()
        expect(editor).to_have_value(draft)
        editor.press("Control+z")
        self.assertIn("    y = 2", self.record()["v"]["code.01"])
        editor.press("Control+Shift+z")
        self.assertEqual(self.record()["v"]["code.01"], draft)
        for mode in ["blank", "starter", "prev"]:
            self.action("drafts:01:01").click()
            self.action("fresh:01:01:" + mode).click()
            if mode == "blank":
                expect(editor).to_have_value("")
                exported = self.download("exportCode:01:01").decode()
                self.assertNotIn("def ", exported.split("# --- Beat Byte checks")[0])
        self.page.reload()
        expect(editor).to_have_value(draft)
        self.assertEqual(self.record()["v"]["code.01"], draft)

    def test_python_reports_and_unicode_output_survive_reload(self):
        # Only run the checked-in example and fixed test strings in a fresh browser.
        self.open("lab:01")
        editor = self.field("code.01")
        editor.fill("def invalid(:")
        self.action("run:01:01").click()
        result = self.page.locator(".result strong")
        expect(result).to_contain_text("Checks couldn’t start", timeout=90000)
        data = (ROOT / "app.js").read_text(encoding="utf8").split("const DATA=", 1)[1]
        solution = json.JSONDecoder().raw_decode(data)[0]["labs"]["01"]["solution"]
        editor.fill(solution + "\nprint('🛰' * 2200)")
        self.action("run:01:01").click()
        expect(result).to_have_text("9 / 9 checks passed", timeout=90000)
        self.page.reload()
        expect(result).to_have_text("9 / 9 checks passed")
        expect(self.page.locator("#warning")).to_be_hidden()
        editor.fill("pass")
        self.assertNotIn("check.01", self.record()["v"])

    def test_sketch_review_and_discard_readback(self):
        self.open("exam:2")
        self.action("beginMock:2:0").click()
        for text in ["Clarification desk", "Reveal interviewer response"]:
            self.page.locator("summary").filter(has_text=text).click()
        self.action("designNode:2:3").press("Enter")
        expect(self.page.locator("main details[open]")).to_have_count(2)
        expect(self.action("designNode:2:3")).to_be_focused()
        self.action("endMock").click()
        self.action("finishMock").click()
        self.page.locator("summary").filter(has_text="Prompt and your work").click()
        expect(self.page.locator("main")).to_contain_text("System sketch · Store")
        expect(self.page.locator("main")).not_to_contain_text("No draft saved")
        self.action("discardMock").click()
        self.action("confirmDiscard").click()
        self.assertIsNone(self.record()["timer"])
        self.assertNotIn("mock2.design", self.record()["v"])

    def test_expiry_elsewhere_preserves_search(self):
        self.page.clock.install()
        self.open("exam:2")
        self.action("beginMock:2:1").click()
        self.open("course")
        self.action("reference").press("Enter")
        search = self.page.locator("#search")
        search.fill("heap")
        self.page.clock.fast_forward("03:00:00")
        expect(search).to_be_focused()
        expect(search).to_have_value("heap")
        expect(self.page.locator("#dialogStatus")).to_contain_text("Time is up")
        self.assertTrue(self.record()["timer"]["closed"])
        self.page.keyboard.press("Escape")
        expect(self.action("reference")).to_be_focused()

    def test_recovery_stays_reachable_while_editing_at_double_text_size(self):
        self.page.add_init_script("""Storage.prototype.setItem = () => {
            throw new DOMException('Full', 'QuotaExceededError')
        }""")
        self.open("exam:0")
        self.action("beginMock:0:0").click()
        self.page.evaluate("document.documentElement.style.fontSize = '32px'")
        editor = self.page.locator(".editor")
        draft = "first line\n" + ("next\n" * 70)
        editor.fill(draft)
        warning = self.page.locator("#warning")
        recovery = warning.get_by_role("button", name="Recovery options")
        for width, height in [(320, 640), (568, 320)]:
            self.page.set_viewport_size({"width": width, "height": height})
            editor.press("Control+End")
            editor.press("Control+Home")
            expect(recovery).to_be_in_viewport(ratio=1)
            self.assertLessEqual(recovery.bounding_box()["y"] + recovery.bounding_box()["height"],
                                 warning.bounding_box()["y"] + warning.bounding_box()["height"])
            self.assertTrue(editor.evaluate("""el => {
                const rect = el.getBoundingClientRect()
                return document.elementFromPoint(rect.x + 20, rect.y + 24) === el
            }"""))
        recovery.press("Enter")
        expect(self.page.locator("#backupStorage")).to_contain_text("unavailable")
        exported = json.loads(self.download("backupExport"))
        self.assertIn(draft, exported["v"].values())

    def test_second_tab_does_not_overwrite_the_first_or_interrupt_a_mock(self):
        self.open("exam:2")
        self.action("beginMock:2:1").click()
        peer = self.page.context.new_page()
        peer.goto(self.origin + "#exam:2")
        expect(peer.locator("#warning")).to_contain_text("Another tab")
        self.assertFalse(self.record()["timer"]["interrupted"])
        self.open("notebook:story1")
        self.field(STORY).fill("owner")
        peer.goto(self.origin + "#notebook:story1")
        peer.locator(f'[data-field="{STORY}"]').fill("separate draft")
        self.assertEqual(self.record()["v"][STORY], "owner")
        peer.locator("#warning [data-do=backup]").click()
        with peer.expect_download() as download:
            peer.locator("[data-do=backupExport]").click()
        self.assertEqual(json.loads(download.value.path().read_bytes())["v"][STORY], "separate draft")
        peer.close()

    def test_missing_offline_bundle_retries_without_clearing_storage(self):
        self.open("notebook:story1")
        self.field(STORY).fill("still here")
        self.page.wait_for_function("!!navigator.serviceWorker.controller")
        removed = self.page.evaluate("""async () => {
            const name = (await caches.keys()).find(key => key.includes(':app:'))
            return (await caches.open(name)).delete('app.js')
        }""")
        self.assertTrue(removed)
        context = self.page.context
        context.new_cdp_session(self.page).send("Network.clearBrowserCache")
        context.set_offline(True)
        self.page.reload()
        expect(self.page.locator("#loadFailure")).to_contain_text("Reconnect")
        context.set_offline(False)
        with self.page.expect_navigation():
            self.page.get_by_role("button", name="Retry").press("Enter")
        expect(self.field(STORY)).to_have_value("still here")
        self.action("settings").click()
        status = self.page.locator("#cacheState")
        expect(status).to_contain_text("Lessons ready")
        # The boot repair is verified automatically. Damage a different
        # essential file to exercise the explicit repair action as well.
        self.assertTrue(self.page.evaluate("""async () => (await caches.open(
            (await caches.keys()).find(k=>k.includes(':app:')))).delete('assets/mark.svg')"""))
        self.action("verifyCache").click()
        expect(status).to_contain_text("incomplete")
        self.action("repairCache").click()
        expect(status).to_contain_text("Lessons ready")
        context.set_offline(True)
        self.page.reload()
        expect(self.field(STORY)).to_have_value("still here")
