#!/usr/bin/env python3
from __future__ import annotations

import argparse
import re
import sys
import xml.etree.ElementTree as ET

from publication_contract import (
    ROOT,
    PublicationContract,
    PublicationContractError,
    find_forbidden_publication_snippets,
    read_repo_text,
    rendered_publication_text,
)


def fail(message: str) -> None:
    print(f"publication validation failed: {message}", file=sys.stderr)
    raise SystemExit(1)


def read(path: str) -> str:
    return read_repo_text(path)


def validate_assets() -> None:
    if list(ROOT.glob("*.pdf")):
        fail("Publish the résumé in the profile repository only")
    if read("dir-editorial.jsx").count("href={window.PROFILE.resumeUrl}") != 2:
        fail("Both résumé buttons must use the profile download URL")
    index = read("index.html")
    for asset in ["styles.css", "dist/app.js", "favicon.svg", "og.svg"]:
        if asset not in index and asset not in {"favicon.svg", "og.svg"}:
            fail(f"index.html does not reference {asset}")
        path = ROOT / asset
        if not path.exists():
            fail(f"missing required asset: {asset}")
        if path.suffix == ".svg":
            try:
                ET.parse(path)
            except ET.ParseError as exc:
                fail(f"{asset} is not valid SVG XML: {exc}")
    if "@babel/standalone" in index or 'type="text/babel"' in index:
        fail("index.html must not depend on browser Babel")


def validate_public_links(contract: PublicationContract) -> None:
    for value in contract.missing_required_public_links():
        fail(f"missing public link or contact value: {value}")


def validate_data_contract(contract: PublicationContract) -> None:
    data = read("data.jsx")
    for global_name in ["PROFILE", "PROJECTS", "STATS"]:
        if f"window.{global_name}" not in data:
            fail(f"data.jsx is missing window.{global_name}")

    required_projects = set(contract.required_project_slugs)
    slugs = set(re.findall(r'slug:\s*"([^"]+)"', data))
    missing = sorted(required_projects - slugs)
    if missing:
        fail(f"missing required project slugs: {', '.join(missing)}")

    projects_block = data.split("// Stats", 1)[0]
    repo_values = re.findall(r'repo:\s*"([^"]+)"', projects_block)
    broken = [repo for repo in repo_values if "/" not in repo]
    if broken:
        fail(f"repo values must be owner/name pairs: {', '.join(broken)}")

    if contract.update_marker.lower() not in read("dir-editorial.jsx").lower():
        fail("dir-editorial.jsx masthead is missing the public update marker")
    contract.validate_claim_ledger()
    forbidden = find_forbidden_publication_snippets(rendered_publication_text())
    if forbidden:
        fail("rendered publication still contains " + ", ".join(forbidden))


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Validate the static portfolio publication contract.")
    parser.add_argument(
        "--smoke",
        action="store_true",
        help="exercise imports, argument parsing, and contract loading without running full publication checks",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> None:
    args = parse_args(sys.argv[1:] if argv is None else argv)

    try:
        contract = PublicationContract.load()
    except PublicationContractError as exc:
        fail(str(exc))

    if args.smoke:
        print("publication CLI smoke passed")
        return

    validate_assets()
    validate_public_links(contract)
    validate_data_contract(contract)
    print("publication validation passed")


if __name__ == "__main__":
    main()
