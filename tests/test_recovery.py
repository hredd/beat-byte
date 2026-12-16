"""Exercise local recovery with synthetic records in isolated browser profiles."""
import json

from playwright.sync_api import expect

from test_app import BrowserCase, KEY, STORY


class Recovery(BrowserCase):
    def test_last_edit_survives_without_a_pagehide_checkpoint(self):
        self.open("notebook:story1")
        self.field(STORY).fill("old")
        # Grow an otherwise normal v2 profile beyond the edit log threshold.
        self.page.evaluate("""key => {
            const data = JSON.parse(localStorage.getItem(key))
            for (let i = 2; i <= 7; ++i) data.v['n.story' + i + '.0'] = 'x'.repeat(38000)
            localStorage.setItem(key, JSON.stringify(data))
        }""", KEY)
        self.page.reload()
        expect(self.field(STORY)).to_have_value("old")
        # Snapshot in the input task, before an idle or pagehide save can run.
        snapshot = self.field(STORY).evaluate("""(el, key) => {
            el.value = 'latest character!'
            el.dispatchEvent(new Event('input', {bubbles: true}))
            return [key, key + '.edits'].map(name => ({name, value: localStorage.getItem(name)}))
        }""", KEY)
        self.assertEqual(json.loads(snapshot[0]["value"])["v"][STORY], "old")
        self.assertEqual(json.loads(snapshot[1]["value"])["fields"][STORY], "latest character!")

        fresh = self.browser.new_context(storage_state={
            "cookies": [], "origins": [{"origin": self.origin.rstrip("/"), "localStorage": snapshot}]
        })
        self.addCleanup(fresh.close)
        page = fresh.new_page()
        page.goto(self.origin)
        expect(page.locator(f'[data-field="{STORY}"]')).to_have_value("latest character!")
        page.locator("nav [data-go=notebook]").click()
        saved, log = page.evaluate("""key => [
            JSON.parse(localStorage.getItem(key)), localStorage.getItem(key + '.edits')
        ]""", KEY)
        self.assertIsNone(log)
        self.assertEqual(saved["v"][STORY], "latest character!")
        self.assertEqual(saved["v"]["n.story7.0"], "x" * 38000)

    def test_cancel_an_inflight_import_then_choose_another_copy(self):
        self.open("notebook:story1")
        self.field(STORY).fill("current")
        self.navigate("notebook")
        current = self.record()
        self.page.evaluate("""() => {
            const read = File.prototype.text
            File.prototype.text = function () {
                if (this.name !== "slow.json") return read.call(this)
                return new Promise(resolve => {
                    window.finishRead = async () => resolve(await read.call(this))
                })
            }
        }""")

        def choose(name, text):
            self.page.locator("main [data-do=backup]").click()
            record = {**current, "v": {**current["v"], STORY: text}}
            self.page.locator("#importFile").set_input_files({
                "name": name, "mimeType": "application/json", "buffer": json.dumps(record).encode()
            })

        choose("slow.json", "first answer")
        expect(self.page.locator("#importStatus")).to_contain_text("Checking")
        self.page.keyboard.press("Escape")
        choose("chosen.json", "second answer")
        source = self.page.locator(".backup-source")
        expect(source).to_contain_text("chosen.json")
        self.page.evaluate("async () => { await window.finishRead() }")
        expect(source).to_contain_text("chosen.json")
        expect(self.page.locator("#modal")).not_to_contain_text("second answer")
        self.assertEqual(self.record(), current)
        self.action("restoreBackup").click()
        self.page.reload()
        self.navigate("notebook:story1")
        expect(self.field(STORY)).to_have_value("second answer")

    def test_preserve_unreadable_bytes_before_replacing_the_record(self):
        self.open("notebook:story1")
        self.field(STORY).fill("recover me")
        good = self.record()
        raw = '{"invalid":'
        self.page.evaluate("([key, raw]) => localStorage.setItem(key, raw)", [KEY, raw])
        self.page.reload()
        self.page.locator("#warning [data-do=backup]").click()
        self.assertEqual(self.download("damagedExport"), raw.encode())
        self.page.locator("#importFile").set_input_files({
            "name": "good.json", "mimeType": "application/json", "buffer": json.dumps(good).encode()
        })
        expect(self.action("restoreBackup")).to_be_visible()
        self.assertEqual(self.download("damagedExport"), raw.encode())
        self.assertEqual(self.page.evaluate("key => localStorage.getItem(key)", KEY), raw)
        self.action("restoreBackup").press("Enter")
        self.page.reload()
        expect(self.field(STORY)).to_have_value("recover me")
        expect(self.page.locator("#warning")).to_be_hidden()
