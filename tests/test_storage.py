"""Storage failure, recovery and privacy checks in disposable profiles."""
import json
from playwright.sync_api import expect
from test_app import BrowserCase, KEY, STORY

EDIT = KEY + ".edits"


def profile(**updates):
    data = dict(schema=2, rev=8, route="notebook:story1", v={STORY: "old"},
                runs=[], timer=None, reviews={}, events=[])
    return {**data, **updates}


def sample(data, name="selected.json"):
    return {"name": name, "mimeType": "application/json",
            "buffer": data if isinstance(data, bytes) else json.dumps(data).encode()}


class Storage(BrowserCase):
    def seed(self, data, edit=None):
        self.sequence = getattr(self, "sequence", 0) + 1
        marker = f"seed-{self.sequence}"
        args = json.dumps([marker, KEY, data, edit])
        self.page.add_init_script("""(([marker,key,data,edit]) => {
            if(sessionStorage.getItem(marker)) return
            sessionStorage.setItem(marker, 'done')
            localStorage.setItem(key, JSON.stringify(data))
            if(edit) localStorage.setItem(key+'.edits',JSON.stringify({
                base:data.rev, length:JSON.stringify(data).length, rev:data.rev+1,
                route:data.route, fields:edit
            }))
        })(""" + args + ")")
        self.page.goto(self.origin + "?" + marker)
        expect(self.page.locator("main h1")).to_be_visible()

    def backup(self):
        self.action("settings").click()
        self.page.locator("#modal [data-do=backup]").click()

    def choose(self, data):
        self.page.locator("#importFile").set_input_files(sample(data))

    def lose_receipt(self, key):
        self.page.evaluate("""target => {
            const get=Storage.prototype.getItem, put=Storage.prototype.setItem
            let receipt=false
            Storage.prototype.setItem=function(k,v){
                put.call(this,k,v)
                if(k===target) receipt=true
            }
            Storage.prototype.getItem=function(k){
                if(k===target && receipt){
                    receipt=false
                    target=null
                    throw Error('confirming read unavailable')
                }
                return get.call(this,k)
            }
        }""", key)

    def test_unconfirmed_writes_preserve_later_work(self):
        for key in (KEY, EDIT):
            with self.subTest(key=key):
                data = profile()
                if key == EDIT:
                    data["v"].update({f"n.story{i}.0": "x" * 31000 for i in range(2, 8)})
                self.seed(data)
                self.lose_receipt(key)
                self.field(STORY).fill("first")
                self.assertIn("unconfirmed", self.page.locator("#warning").text_content().lower())
                self.field(STORY).fill("first and second")
                self.backup()
                self.action("retrySave").click()
                expect(self.page.locator("#warning")).to_be_hidden()
                self.page.reload()
                expect(self.field(STORY)).to_have_value("first and second")

    def test_same_revision_different_bytes_are_never_adopted(self):
        self.seed(profile())
        self.lose_receipt(KEY)
        self.field(STORY).fill("lost receipt")
        self.page.evaluate("""key=>{
            const saved=JSON.parse(localStorage.getItem(key))
            saved.v['n.story1.0']='another copy'
            localStorage.setItem(key,JSON.stringify(saved))
        }""", KEY)
        self.field(STORY).fill("private")
        self.backup()
        self.action("retrySave").click()
        self.assertEqual(self.record()["v"][STORY], "another copy")
        self.assertEqual(json.loads(self.download("backupExport"))["v"][STORY], "private")

    def test_local_repair_is_separate_from_downloading(self):
        timer = dict(id=4, start=1, end=88000001, elapsed=0, left=88000000, timed=True,
                     paused=True, interrupted=False, closed=False)
        self.seed(profile(timer=timer))
        original = self.page.evaluate("key => localStorage.getItem(key)", KEY)
        self.backup()
        self.action("previewRepair").click()
        self.assertTrue(self.action("restoreBackup").is_disabled())
        self.assertEqual(self.download("damagedExport"), original.encode())
        self.assertTrue(self.action("restoreBackup").is_disabled())
        self.page.keyboard.press("Escape")
        self.page.reload()
        expect(self.page.locator("#warning")).to_be_visible()
        self.assertEqual(self.page.evaluate("key => localStorage.getItem(key)", KEY), original)
        self.backup()
        self.action("previewRepair").click()
        self.page.locator('[name=repairConsent][value=without]').check()
        self.action("restoreBackup").click()
        self.assertEqual(self.record()["timer"], {**timer, "left": 28 * 60000, "interrupted": True})
        self.assertEqual(self.record()["v"], {STORY: "old"})

    def test_transfer_requires_both_incoming_reads(self):
        self.seed(profile())
        peer = self.page.context.new_page()
        peer.goto(self.origin)
        text = peer.locator(f'[data-field="{STORY}"]')
        text.fill("private")
        peer.locator("#warning [data-do=backup]").click()
        peer.locator('[data-do="takeControl"]').click()
        peer.evaluate("""key => {
            const get=Storage.prototype.getItem
            window.block=key
            Storage.prototype.getItem=function(k){
                if(k===window.block) throw Error('read denied')
                return get.call(this,k)
            }
        }""", EDIT)
        peer.locator('[data-do="confirmTransfer"]').click()
        expect(peer.locator("#modal-title")).to_contain_text("Saving paused")
        expect(text).to_have_value("private")
        with peer.expect_download() as download:
            peer.locator("#modal [data-do=backupExport]").click()
        self.assertEqual(json.loads(download.value.path().read_bytes())["v"][STORY], "private")
        self.assertEqual(self.record()["v"][STORY], "old")
        peer.evaluate("window.block=null")
        peer.locator("#modal [data-do=takeControl]").click()
        peer.locator('[data-do="confirmTransfer"]').click()
        expect(text).to_have_value("old")
        expect(peer.locator("#warning")).to_be_hidden()
        text.fill("recovered")
        self.assertEqual(self.record()["v"][STORY], "recovered")

    def test_committed_replacement_warns_until_old_log_removed(self):
        self.page.add_init_script("""{
            const put=Storage.prototype.setItem, remove=Storage.prototype.removeItem
            const edit='beat-byte.leo.v2.edits'
            Storage.prototype.setItem=function(k,v){
                if(k===edit && localStorage.block) throw Error('journal unavailable')
                return put.call(this,k,v)
            }
            Storage.prototype.removeItem=function(k){
                if(k===edit && localStorage.block) throw Error('cleanup unavailable')
                return remove.call(this,k)
            }
        }""")
        self.seed(profile(), {STORY: "older private work"})
        self.page.evaluate("localStorage.block='1'")
        self.backup()
        self.choose(profile(v={STORY: "new"}))
        self.action("restoreBackup").click()
        self.assertEqual(self.record()["v"][STORY], "new")
        self.assertIn("older edits", self.page.locator("#warning").text_content().lower())
        self.page.reload()
        expect(self.field(STORY)).to_have_value("new")
        expect(self.page.locator("#warning")).to_contain_text("older edits")
        self.page.evaluate("delete localStorage.block")
        self.backup()
        self.action("retrySave").click()
        expect(self.page.locator("#warning")).to_be_hidden()
        self.assertIsNone(self.page.evaluate("k=>localStorage.getItem(k)", EDIT))

    def test_invalid_ownership_and_unsupported_files_allow_retry(self):
        self.page.set_viewport_size({"width": 320, "height": 568})
        self.seed(profile())
        self.page.evaluate("document.documentElement.style.fontSize = '32px'")
        self.backup()
        for data, reason in [
            (b"broken", "JSON"), ({"schema": 3}, "version 3"),
            (profile(v={"attempt.4": "other response"}), "missing or invalid"),
            (profile(v={"repair.0": "other repair", "repaired.0": "1"}), "missing or invalid"),
        ]:
            self.choose(data)
            message = self.page.locator("#importStatus")
            expect(message).to_contain_text("Nothing was replaced")
            self.assertIn(reason, message.text_content())
            expect(message).to_be_in_viewport(ratio=1)
            self.assertEqual(self.record()["v"][STORY], "old")
        self.page.set_viewport_size({"width": 320, "height": 340})
        self.choose(b"broken")
        expect(message).to_contain_text("readable JSON")
        retry = message.locator("button")
        valid = profile(route="course", v={"code.01": "  ", "prev.01": "private source"})
        if retry.count():
            expect(message).to_be_focused()
            expect(message.locator("strong")).to_be_in_viewport(ratio=1)
            expect(retry).to_be_in_viewport(ratio=1)
            with self.page.expect_file_chooser() as dialog_file:
                retry.press("Enter")
            dialog_file.value.set_files(sample(valid))
        else:
            expect(self.page.locator("#importFile")).to_be_in_viewport(ratio=1)
            expect(message).to_be_in_viewport(ratio=1)
            self.choose(valid)
        self.page.set_viewport_size({"width": 320, "height": 568})
        dialog = self.page.locator("#modal")
        expect(dialog).to_contain_text("This tab")
        expect(dialog).to_contain_text("Selected backup")
        expect(dialog).to_contain_text("1 previous draft")
        expect(dialog).not_to_contain_text("private source")
        self.action("cancelImport").click()
        self.assertEqual(self.record()["v"][STORY], "old")

    def test_confirmed_transfer_outlives_the_dialog(self):
        self.seed(profile())
        # A startup request with incompatible Web Locks options would elect
        # a fallback owner, yet allow a separate native lock during takeover.
        held = "key=>navigator.locks.query().then(q=>q.held.filter(l=>l.name===key).length)"
        self.assertEqual(self.page.evaluate(held, KEY), 1)
        peer = self.page.context.new_page()
        peer.goto(self.origin)
        peer.locator("#warning [data-do=backup]").click()
        peer.locator('#modal [data-do="takeControl"]').click()
        peer.evaluate("""()=>{
            document.querySelector('[data-do=confirmTransfer]').click()
            document.querySelector('#modal [data-do=close]').click()
        }""")
        expect(peer.locator("#warning")).to_be_hidden()
        expect(self.page.locator("#warning")).to_be_visible()
        self.assertEqual(peer.evaluate(held, KEY), 1)
        peer.locator(f'[data-field="{STORY}"]').fill("new writer")
        self.field(STORY).fill("local only")
        self.assertEqual(self.record()["v"][STORY], "new writer")

    def test_hidden_excerpts_and_individual_unmarked_choices(self):
        row = dict(skill="day23", kind="assisted", outcome="pass", when=1700000000000)
        older = [{**row, "source": "answer", "detail": "old answer"},
                 {**row, "detail": "ambiguous"},
                 {**row, "source": "feedback", "detail": "old feedback"}]
        later = [{**row, "skill": "signal0", "detail": "trace"} for _ in range(41)]
        data = profile(v={"d23.answer": "revised"}, events=older + later)
        self.seed(data)
        self.backup()
        self.page.locator("#modal [data-do=manageExcerpts]").click()
        expect(self.page.locator("#excerptList")).to_contain_text("old answer")
        self.page.locator("#selectAnswers").check()
        expect(self.page.locator(".excerpt-entry input:checked")).to_have_count(1)
        self.action("removeExcerpts").click()
        self.page.reload()
        expect(self.page.locator("main h1")).to_be_visible()
        self.backup()
        result = json.loads(self.download("backupExport"))
        self.assertEqual(result["v"], data["v"])
        self.assertEqual(result["events"], [{**older[0], "detail": ""}] + older[1:] + later)

    def test_running_deadline_changes_require_new_consent(self):
        self.seed(profile())
        self.backup()
        now = self.page.evaluate("window.testTime = Date.now()")
        self.page.evaluate("Date.now = () => window.testTime")
        timer = dict(id=2, start=now, end=now + 60000, elapsed=0, left=60000, timed=True,
                     paused=False, interrupted=False, closed=False)
        self.choose(profile(v={STORY: "incoming"}, timer=timer))
        expect(self.page.locator("#modal")).to_contain_text("Still counting")
        self.page.evaluate("window.testTime += 61000")
        self.action("restoreBackup").click()
        expect(self.page.locator("#modal")).to_contain_text("Time is up")
        self.assertEqual(self.record()["v"][STORY], "old")
        self.action("restoreBackup").click()
        saved = self.record()
        self.assertEqual(saved["v"][STORY], "incoming")
        self.assertTrue(saved["timer"]["interrupted"] and saved["timer"]["closed"])
        self.assertEqual(saved["timer"]["end"], timer["end"])

    def test_initial_mission_write_can_lose_its_receipt(self):
        fields = {f"n.story{i}.0": "x" * 38000 for i in range(2, 8)}
        fields.update({"sig.path": "A", "sig.step": "0", "mission": "signal"})
        self.seed(profile(route="play:signal", v=fields))
        self.lose_receipt(EDIT)
        self.action("fly:B").press("Enter")
        expect(self.page.locator("#warning")).to_contain_text("unconfirmed")
        self.action("undo").press("Enter")
        self.backup()
        self.action("retrySave").click()
        self.page.reload()
        expect(self.page.locator("main h1")).to_be_visible()
        self.assertEqual(self.record()["v"]["sig.path"], "A")
        self.action("fly:B").press("Enter")
        self.action("fly:F").press("Enter")
        saved = self.record()
        self.assertEqual(saved["v"]["sig.path"], "ABF")
        self.assertEqual([event["outcome"] for event in saved["events"]], ["pass"])

    def test_large_check_stops_without_replacing_another_file(self):
        self.seed(profile())
        data = profile(v={f"n.daily{i}.0": "x" * 39000 for i in range(1, 29)})
        self.backup()
        # Hold one worker at dispatch, then check a second file of the same
        # name. A subsequent real worker must finish the original validation.
        self.page.evaluate("""()=>{
            window.readerEvents=[]
            window.Worker=class extends Worker {
                constructor(...args){
                    super(...args)
                    this.addEventListener('message',e=>{
                        if(e.data?.version) readerEvents.push(e.data.version)
                    })
                }
                postMessage(value){
                    if(readerEvents.length===0){
                        readerEvents.push('held')
                        return
                    }
                    super.postMessage(value)
                }
                terminate(){readerEvents.push('stopped');super.terminate()}
            }
        }""")
        self.choose(data)
        expect(self.page.locator("#importStatus")).to_contain_text("Checking")
        self.choose(profile(route="course"))
        expect(self.page.locator(".backup-summary").last).to_contain_text("Course")
        self.assertEqual(self.page.evaluate("readerEvents"), ["held", "stopped"])
        self.action("cancelImport").click()
        self.backup()
        self.choose(data)
        expect(self.page.locator(".backup-summary").last).to_contain_text("28 filled notebook fields")
        self.assertEqual(self.page.evaluate("readerEvents"), ["held", "stopped", 2, "stopped"])
        self.action("cancelImport").click()
        self.assertEqual(self.record(), profile())
