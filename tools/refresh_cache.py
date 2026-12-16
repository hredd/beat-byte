"""Refresh or verify the static site's service worker after changing its files."""

import argparse
import hashlib
import json
from pathlib import Path
import re


def compact(value):
    return json.dumps(value, separators=(",", ":"))


def digest(content):
    return hashlib.sha256(content).hexdigest()


def build_worker(root, source):
    # Only publish explicitly listed files. Development files stay out of the cache.
    line = re.search(r'^const files=(\{.*\}), version="[0-9a-f]{16}", runtimeVersion="[0-9a-f]{16}"$', source, re.M)
    if not line:
        raise ValueError("Expected a Beat Byte manifest in sw.js")
    files = {name: digest((root / name).read_bytes()) for name in json.loads(line[1])}
    runtime = {name: value for name, value in files.items() if name.startswith("runtime/")}
    runtime_version = digest(compact(runtime).encode())[:16]

    # Changes to the worker itself also need an isolated install cache.
    def render(version):
        manifest = f'const files={compact(files)}, version="{version}", runtimeVersion="{runtime_version}"'
        return source[:line.start()] + manifest + source[line.end():]

    return render(digest(render("").encode())[:16])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Report stale hashes without writing")
    args = parser.parse_args()
    worker = Path(__file__).resolve().parents[1] / "sw.js"
    original = worker.read_bytes()
    updated = build_worker(worker.parent, original.decode()).encode()
    if original == updated:
        print("All offline files and cache versions match.")
    elif args.check:
        raise SystemExit("Cache manifest is stale. Run python3 tools/refresh_cache.py.")
    else:
        worker.write_bytes(updated)
        print("Updated the service worker manifest.")
