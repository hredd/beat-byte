# Checking Beat Byte

Run these commands from the repository root. Beat Byte ships as a static site. Only the checks need development tools.

## Static files

After any change to a cached site file or the service worker, refresh the SHA-256 manifest and version with `python3 tools/refresh_cache.py`. Include the updated `sw.js` with the changed files. The tool follows the explicit file list in `sw.js`. It keeps the Python cache version stable when only the app changes.

Check the manifest and JavaScript syntax without writing any files.

```sh
python3 tools/refresh_cache.py --check
node --check app.js
node --check worker.js
node --check sw.js
```

## Browser regressions

Use Python 3.12 with Playwright for Python and Chromium. The tests prefer `CHROMIUM_EXECUTABLE`, then a `chromium` executable on PATH, then Playwright's own browser. For a new environment, install Playwright in a virtual environment and use `python3 -m playwright install chromium` if Chromium is missing.

```sh
python3 -B -m unittest discover -s tests -v
```

The tests use temporary loopback servers, disposable browser profiles and synthetic data. They cover keyboard and history navigation, draft protection, import and export, placement, missions, daily study, mock interviews, Python grading and recovery after a failed save or damaged offline cache. No account or external API is required. Clipboard, service worker and offline checks use Chromium features.

Run the release checks on their own for a quick review of the published content and packaged files.

```sh
python3 -B tests/test_release.py -v
```

These checks compare links, editor keys, mock problems, Signal Run results, launch paths under `/beat-byte/` and both offline file lists. They exercise invalid copies in memory to confirm broken links are detected. They leave the checkout unchanged and do not start the Python runtime.

## Extended Python and SQLite checks

```sh
python3 -B tests/check_exercises.py
```

Allow several minutes. This separate suite runs all bundled example solutions in every lab, placement and mock editor in the browser and executes their Python downloads in local CPython. Run it only on a trusted checkout. Python's `-I` flag isolates interpreter configuration and does not sandbox code. The suite uses the checked-in examples in fresh profiles. Never supply someone else's drafts or an imported backup to this runner.
