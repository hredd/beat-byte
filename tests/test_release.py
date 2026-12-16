"""Offline release relationships. Run with python3 -B tests/test_release.py -v."""

import json
import re
import unittest
from urllib.parse import urljoin

from check_exercises import MOCK_SLOTS
from test_app import BrowserCase, ROOT


BASE = "https://example.invalid/beat-byte/"


def packaged_files():
    manifest = json.JSONDecoder().raw_decode((ROOT / "sw.js").read_text().split("const files=", 1)[1])[0]
    return set(manifest)


def check_files(files):
    """The hash refresher can only verify files that were listed."""
    assets = {path.relative_to(ROOT).as_posix() for directory in ("runtime", "assets")
              for path in (ROOT / directory).rglob("*") if path.is_file()}
    required = assets | {"app.js", "app.css", "index.html", "manifest.webmanifest", "worker.js"}
    assert not required - files, f"Missing from offline manifest: {sorted(required - files)}"
    for name in files:
        assert (ROOT / name).is_file(), f"Unknown offline file: {name}"
        assert urljoin(BASE, name) == BASE + name, f"Outside the installation: {name}"

    product = (ROOT / "app.js").read_text()
    media, _ = json.JSONDecoder().raw_decode(product.split("ASSETS=", 1)[1])
    assert set(media.values()) <= files, "App artwork missing from offline files"
    worker = (ROOT / "worker.js").read_text()
    allowed, _ = json.JSONDecoder().raw_decode(worker.split("const allowed=new Set((", 1)[1])
    assert {"runtime/" + key for key in allowed} == {f for f in files if f.startswith("runtime/")}, \
        "Python worker files differ from the offline runtime"
    manifest = json.loads((ROOT / "manifest.webmanifest").read_text())
    for field in ("scope", "start_url", "id"):
        assert urljoin(BASE, manifest[field]) == BASE, f"Wrong installation {field}"
    resources = [icon["src"] for icon in manifest["icons"]]
    resources += re.findall(r'(?:src|href)="([^"#]+)"', (ROOT / "index.html").read_text())
    resources += re.findall(r'url\(["\']?([^)"\']+)', (ROOT / "app.css").read_text())
    for name in resources:
        url = urljoin(BASE, name)
        assert url.startswith(BASE) and url[len(BASE):] in files, f"Unknown launch resource: {name}"


# Evaluate the actual route, editor and recap functions in an empty document.
# The storage bootstrap, service worker and code interpreter are never started.
CHECK_CATALOG = r"""
slots => {
 const errors=[]
 const expect=(ok,reason)=>{if(!ok)errors.push(reason)}
 function route(id,from){expect(validRoute(id),from+' → '+id)}
 const html=document.createElement('template')
 function links(body,from){
  html.innerHTML=body
  for(const el of html.content.querySelectorAll('a[href^="#"],[data-go],select[data-jump] option')){
   const target=el.getAttribute('href')?.slice(1)??el.dataset.go??el.value
   const parsed=fragment(target)
   expect(parsed.route&&validRoute(parsed.route),from+' → '+target)
   if(el.dataset.go){
    expect(parsed.route===el.dataset.go,from+' inconsistent link '+target)
    const step=el.dataset.phase
    expect(parsed.phase===(step===undefined?undefined:+step)&&parsed.fresh===el.dataset.fresh,
     from+' inconsistent study step '+target)
   }
  }
 }
 for(const [id,book] of Object.entries(DATA.books)){
  expect(book.sections.length,id+' has no sections')
  book.sections.forEach(([title],i)=>{
   const source=sectionRoute(id,i)
   route(source,title)
   state.route=source
   links(screens.book(id,String(i)),source)
  })
 }
 for(const hit of referenceEntries())route(hit.route,hit.title)
 for(const name of Object.keys(missions))route('play:'+name,name)
 for(const tab of suits)route(routeTarget(tab),tab)
 // Inspect the links a reader actually gets, including screen-specific
 // proof, worksheet, scorecard and final-review links outside the books.
 function screen(routeId){
  route(routeId,routeId)
  state.route=routeId
  const [name,...args]=routeId.split(':')
  links(screens[name](...args),routeId)
 }
 for(const id of [...suits,'phone','place','place:repair'])screen(id)
 for(const name of Object.keys(missions))screen('play:'+name)
 for(const name of ['greedy','trie','capacity'])screen('clinic:'+name)
 for(const id of notebookPages)screen('notebook:'+id)
 for(let n=1;n<dayTitles.length;n++)expect(DATA.days[n],'Missing Day '+n)
 for(const [id,day] of Object.entries(DATA.days)){
  const n=Number(id)
  route('day:'+id,day.title)
  screen('quick:'+id)
  screen('session:'+id)
  expect(dayTitles[n]&&DATA.books[dayId(n)]&&activities[n]&&DATA.quick[n-1]&&DATA.variations[n-1], 'Day '+id+' is incomplete')
  state.route='day:'+id
  for(let phase=0;phase<phases.length;phase++){
   set(dk('step',n),phase)
   links(screens.day(id),'Day '+id+' '+phases[phase])
  }
 }
 for(const id of coreLabIds){
  expect(DATA.labs[id]&&DATA.labs[variantId(id)]?.base===id,'Lab pairing '+id)
 }
 const exercises=new Set()
 function editorAt(id,key,markup){
  const spec=getSpec(id)
  expect(spec?.id===id&&editorSpec(key)===spec,'Editor '+key+' → '+id)
  if(!spec)return
  html.innerHTML=markup
  const box=html.content.querySelector('[data-editor="'+key+'"]')
  expect(box?.querySelector('[data-do="exportCode:'+id+':'+key+'"]'),'Wrong editor action for '+key)
  expect(spec.runner||spec.cases?.length===spec.checks,'Case total for '+id)
  exercises.add(id)
 }
 for(const [id,task] of Object.entries(DATA.labs)){
  route('lab:'+id,id)
  route('day:'+task.day,id)
  const page=screens.lab(id)
  links(page,id)
  editorAt(id,id,page)
 }
 editorAt('baseline','baseline',screens.place())
 editorAt('baseline','repairBaseline',screens.place('repair'))
 DATA.exams.forEach((exam,i)=>{
  const expected=slots[i]||[]
  screen('exam:'+i)
  expect(JSON.stringify(mockTasks[i])===JSON.stringify(expected),'Wrong mock slot in exam '+i)
  expect(mockDrills[i]?.length===rubric(i).labels.length,'Missing rubric drill in exam '+i)
  for(const [dest] of mockDrills[i])route(dest,'exam '+i+' drill')
  for(const text of [exam.prompt,exam.more,exam.key])links(text||'',exam.name)
  expected.forEach((id,j)=>{
   set(mockPrefix(i)+'problem',j)
   const key=mockCodeKey(i,j)
   expect(ownsMockKey(i,'code.'+key),'Wrong saved field '+key)
   editorAt(id,key,mockWork(i))
  })
 })
 for(const id of Object.keys(DATA.mockLabs))expect(exercises.has(id),'Unused exercise '+id)
 Object.assign(state.v,{'sig.step':'6','sig.won0':'ABF','sig.won1':'ACDF','sig.won4':'ABDF'})
 const recap=completedFlights().filter(x=>x.check)
 expect(recap.length===2,'Expected the two weighted Signal comparisons')
 const checks=DATA.labs.signal.cases.map(c=>({...c,ok:true}))
 for(const {check,ms} of recap){
  const matches=checks.filter(c=>checkLabel('signal',c.label)===check)
  expect(matches.length===1&&matches[0].expected===ms,'Signal binding '+check)
 }
 html.innerHTML=flightResults({checks})
 expect(html.content.querySelectorAll('.yes').length===recap.length,'Signal comparison missing in results')
 return errors
}
"""


class Release(BrowserCase):
    def test_assets(self):
        files = packaged_files()
        check_files(files)
        with self.assertRaisesRegex(AssertionError, "assets/mark.svg"):
            check_files(files - {"assets/mark.svg"})

    def test_catalog(self):
        # This is a trusted checkout, with no incoming records or public page.
        markup = (ROOT / "index.html").read_text()
        source = (ROOT / "app.js").read_text()
        prefix, sep, _ = source.partition("history.scrollRestoration=")
        self.assertTrue(sep, "Could not isolate the navigation bootstrap")
        self.page.set_content(markup[markup.index("<body>"):markup.index("<script")])
        self.page.add_script_tag(content=prefix + "\nconst inspect=" + CHECK_CATALOG + """
            window.check = (slots, change) => {
                const snapshot=structuredClone([DATA,mockTasks])
                const views={...screens}
                state=empty()
                try {
                    change(DATA,mockTasks,screens)
                    return inspect(slots)
                } finally {
                    Object.assign(DATA,snapshot[0])
                    Object.assign(mockTasks,snapshot[1])
                    Object.assign(screens,views)
                }
            }
        })();""")

        def inspect(change=""):
            return self.page.evaluate(
                "slots=>window.check(slots,(DATA,mockTasks,screens)=>{" + change + "})",
                {str(index): ids for index, ids in MOCK_SLOTS.items()})

        self.assertEqual(inspect(), [])
        self.assertEqual(inspect("""
            DATA.labs.signal.cases.reverse()
            DATA.books.start.sections.push(['Extra section','<p>Another example.</p>'])
            DATA.books.start.sections[0][1]+='<p>New introduction.</p>'
        """), [])
        for change, text in [
            ("DATA.books.start.sections[0][1]+='<a href=\"#book:start:9999\">Lost</a>'", "book:start:0 → book:start:9999"),
            ("DATA.labs.signal.cases.find(c=>c.label==='new costs').label='unbound'", "Signal binding new costs"),
            ("mockTasks[1].reverse()", "Wrong mock slot in exam 1"),
            ("const view=screens.readiness; screens.readiness=()=>"
             "view().replaceAll('book:day-30:3','book:day-30:9999')",
             "readiness → book:day-30:9999"),
            ("const view=screens.clinic; screens.clinic=id=>"
             "view(id).replaceAll('book:clinic:1','book:clinic:9999')",
             "clinic:greedy → book:clinic:9999"),
        ]:
            with self.subTest(change=change):
                self.assertIn(text, inspect(change))


if __name__ == "__main__":
    unittest.main()
