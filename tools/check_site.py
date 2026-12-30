"""Run the four independent post-Hugo checks on the same, immutable output."""
import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import os
from pathlib import Path
import subprocess
import sys
import time

TOOLS = Path(__file__).resolve().parent


def check(name, args, build_dir):
    started = time.monotonic()
    result = subprocess.run(
        [sys.executable, "-B", *args, "--build-dir", str(build_dir)],
        cwd=TOOLS.parent, text=True, encoding="utf-8", errors="replace",
        stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
    )
    return name, time.monotonic() - started, result


def run(build_dir, link_cache=None):
    checks = {
        "Site links and notebook exports": ["tools/check_notebook.py"],
        "Wiki passages and return links": ["tools/anima/crosslinks.py", "--check"],
        "LLMS text and URLs": ["tools/check_llms.py"],
        "Citations and bilingual indexes": ["tools/check_agent_reading.py"],
    }
    if link_cache:
        checks["Site links and notebook exports"].extend(["--link-cache", str(link_cache.resolve())])
    started = time.monotonic()
    failed = []
    summary = ["### Site checks", "", "| Check | Seconds | Result |", "| --- | ---: | --- |"]
    with ThreadPoolExecutor(max_workers=len(checks)) as pool:
        futures = [pool.submit(check, name, args, build_dir.resolve()) for name, args in checks.items()]
        for future in as_completed(futures):
            name, seconds, result = future.result()
            status = "failed" if result.returncode else "passed"
            if result.returncode:
                failed.append(name)
            summary.append(f"| {name} | {seconds:.1f} | {status} |")
            if os.getenv("GITHUB_ACTIONS"):
                print(f"::group::{name} ({seconds:.1f}s, {status})")
            else:
                print(f"{name} ({seconds:.1f}s, {status})")
            print(result.stdout.rstrip(), flush=True)
            if os.getenv("GITHUB_ACTIONS"):
                print("::endgroup::", flush=True)
    summary.extend(["", f"Elapsed time {time.monotonic() - started:.1f}s", ""])
    print(summary[-2], flush=True)
    if os.getenv("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as f:
            f.write("\n".join(summary))
    if failed:
        print("Failed checks: " + ", ".join(failed), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build-dir", type=Path, required=True)
    parser.add_argument("--link-cache", type=Path)
    args = parser.parse_args()
    raise SystemExit(run(args.build_dir, args.link_cache))
