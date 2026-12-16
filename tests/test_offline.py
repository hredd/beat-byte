"""Offline startup, verification and deliberate updates in disposable profiles."""

import unittest

from playwright.sync_api import expect
from test_app import BrowserCase, STORY


class Offline(BrowserCase):
    def controlled(self):
        self.page.wait_for_function("!!navigator.serviceWorker.controller", timeout=45000)

    def settings(self):
        self.action("settings").press("Enter")
        return self.page.locator("#cacheState")

    def wait_for_check(self):
        self.page.wait_for_function("""() => document.querySelector(
            '#offlineBox button[aria-disabled="false"]:not([hidden])') !== null""")

    def install_waiting_copy(self):
        # A distinct registration URL exercises the actual installation,
        # waiting and activation states without modifying the checkout.
        self.page.evaluate("""async () => {
            window.testRegistration = await navigator.serviceWorker.register('./sw.js?test-update', {
                scope:'./', updateViaCache:'none'
            })
        }""")
        self.page.wait_for_function("!!window.testRegistration.waiting", timeout=45000)

    def test_delayed_script_and_launch_failure(self):
        p = self.page
        held = []
        p.route("**/app.js", lambda route: held.append(route))
        p.goto(self.origin + "#book:day-08:3", wait_until="commit")
        expect(p.locator("#starting")).to_be_visible()
        expect(p.locator("h1:visible")).to_have_count(0)
        held.pop().continue_()
        expect(p.locator("#reader-section")).to_be_visible()
        expect(p.locator("#starting")).to_have_count(0)
        self.assertTrue(p.url.endswith("#book:day-08:3"))
        # A separate, uncontrolled page gets no application response.
        with self.browser.new_context(service_workers="block") as other:
            q = other.new_page()
            q.route("**/app.js", lambda route: route.fulfill(body="", content_type="text/javascript"))
            q.goto(self.origin)
            expect(q.locator("#loadFailure")).to_be_visible()
            expect(q.locator("#starting")).to_have_count(0)
            expect(q.get_by_role("button", name="Retry")).to_have_count(1)
        with self.browser.new_context(java_script_enabled=False) as plain:
            q = plain.new_page()
            q.goto(self.origin)
            self.assertIn("Enable JavaScript", q.locator("body").inner_text())
            expect(q.locator("#starting")).to_be_hidden()

    def test_corrupt_boot_files_repair_and_return(self):
        for name in ("index.html", "app.js"):
            with self.subTest(name=name), self.browser.new_context() as profile:
                self.check_boot_recovery(profile, name)

    def check_boot_recovery(self, profile, name):
        self.page = p = profile.new_page()
        p.on("pageerror", lambda error: self.errors.append(error))
        self.open("notebook:story1")
        self.controlled()
        expect(self.settings()).to_contain_text("Lessons ready")
        p.keyboard.press("Escape")
        self.field(STORY).fill("local practice stays")
        downloads = []
        profile.on("request", lambda request: downloads.append(request.url) if "/runtime/" in request.url else None)
        network = profile.new_cdp_session(p)
        for content in ("", None):
            with self.subTest(content=content):
                p.evaluate("""async ([name,body])=>{
                    const key=(await caches.keys()).find(k=>k.includes(':app:'))
                    const cache=await caches.open(key)
                    if(body==null)await cache.delete(name)
                    else await cache.put(name,new Response(body,{headers:{'Content-Type':
                        name==='index.html'?'text/html':'text/javascript'}}))
                }""", [name, content])
                network.send("Network.clearBrowserCache")
                profile.set_offline(True)
                p.reload()
                expect(p.locator("#loadFailure")).to_contain_text("Reconnect")
                retry = p.get_by_role("button", name="Retry")
                expect(retry).to_have_count(1)
                profile.set_offline(False)
                with p.expect_navigation():
                    retry.press("Enter")
                expect(self.field(STORY)).to_have_value("local practice stays")
                expect(self.settings()).to_contain_text("Lessons ready")
                p.keyboard.press("Escape")
        profile.set_offline(True)
        p.reload()
        expect(self.field(STORY)).to_have_value("local practice stays")
        self.assertEqual(downloads, [])

    def test_optional_download_failure_rechecks_core(self):
        self.open("lab:01")
        self.controlled()
        p = self.page
        state = self.settings()
        expect(state).to_contain_text("Lessons ready")
        for evict in (False, True):
            if evict:
                self.assertTrue(p.evaluate("""async () => (await caches.open(
                    (await caches.keys()).find(k=>k.includes(':app:')))).delete('assets/mark.svg')"""))
            p.context.set_offline(True)
            self.action("cacheRuntime").press("Enter")
            self.wait_for_check()
            expect(state).to_contain_text("Couldn’t save")
            if evict:
                expect(state).to_contain_text("incomplete")
                expect(state).not_to_contain_text("Lessons ready")
                p.context.set_offline(False)
                self.action("repairCache").press("Enter")
                expect(state).to_contain_text("Lessons ready")
            else:
                expect(state).to_contain_text("Lessons ready")

    def test_overlapping_checks_and_missing_worker(self):
        self.page.add_init_script("""
          Object.defineProperty(window,'Worker',{value:undefined})
          window.verifyPorts=[]
          const send=ServiceWorker.prototype.postMessage
          ServiceWorker.prototype.postMessage=function(data,ports){
           if(data.op==='verify'){verifyPorts.push(ports[0]);return}
           return send.apply(this,arguments)
          }
        """)
        self.open("lab:01")
        self.controlled()
        p = self.page
        p.wait_for_function("verifyPorts.length===1")
        state = self.settings()
        p.keyboard.press("Escape")
        self.settings()
        self.assertEqual(p.evaluate("verifyPorts.length"), 1)
        p.evaluate("verifyPorts[0].postMessage({type:'status',appOk:true,pyOk:true,version:'fixture'})")
        self.wait_for_check()
        expect(state).to_contain_text("Lessons ready")
        expect(state).not_to_contain_text("Python and SQLite verified")
        expect(p.locator("#offlineBox")).to_contain_text("worker")
        expect(self.action("cacheRuntime")).to_have_count(0)
        p.keyboard.press("Escape")
        self.field("code.01").fill("answer")
        expect(p.locator(".engine")).to_contain_text("Export Python + tests")
        self.settings()
        p.wait_for_function("verifyPorts.length===2")
        p.evaluate("verifyPorts[1].postMessage({type:'failure'})")
        expect(self.action("repairCache")).to_be_visible()

    def test_update_during_timed_rehearsal_is_explicit(self):
        self.open("exam:2")
        self.controlled()
        self.install_waiting_copy()
        self.action("beginMock:2:1").press("Enter")
        self.field("mock2.designscope").fill("preserve the sketch")
        deadline = self.record()["timer"]["end"]
        self.settings()
        self.wait_for_check()
        expect(self.page.locator("#updateGroup")).to_contain_text("update is ready")
        self.action("applyUpdate").press("Enter")
        expect(self.page.locator("#versionState")).to_contain_text("deadline")
        self.action("deferUpdate").press("Enter")
        self.assertFalse(self.record()["timer"]["interrupted"])
        expect(self.page.locator("dialog")).not_to_be_visible()
        self.settings()
        self.wait_for_check()
        self.action("applyUpdate").press("Enter")
        with self.page.expect_navigation():
            self.action("confirmUpdate").press("Enter")
        expect(self.field("mock2.designscope")).to_have_value("preserve the sketch")
        timer = self.record()["timer"]
        self.assertTrue(timer["interrupted"])
        self.assertEqual(timer["end"], deadline)


if __name__ == "__main__":
    unittest.main()
