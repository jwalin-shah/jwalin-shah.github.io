from __future__ import annotations

import json
import re
from dataclasses import dataclass
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]
CLAIMS_PATH = ROOT / "public_claims.json"
PUBLICATION_BUNDLE_PATH = ROOT / "dist" / "app.js"
RUNTIME_BUNDLE_PATH = ROOT / ".runtime" / "dist" / "app.js"
PUBLIC_SOURCE_PATHS = ("index.html", "data.jsx", "dir-editorial.jsx")
RENDERED_SOURCE_PATHS = (*PUBLIC_SOURCE_PATHS, "styles.css", "dist/app.js")
LEDGER_STATUSES = frozenset({"evidenced", "historical", "unverified", "withheld"})
LEDGER_CLASSES = frozenset({
    "historical_work",
    "active_project",
    "private_implementation",
    "public_case_study",
    "upstream_contribution",
})
FORBIDDEN_PUBLICATION_SNIPPETS = (
    "Math.sin",
    "totalRepos: 40",
    "publicRepos: 40",
    "sp-heatmap",
)
_COMMIT_RE = re.compile(r"\b[0-9a-f]{7,40}\b")
INVENTORY_SHA256 = "b6e56f99d82cabaacc6eb2a417b64197a596a04b1917c29b2a9c8266b87618f6"
_CASE_STUDY_LINE_RE = re.compile(r'^(?: {2}| {6})"((?:[^"\\]|\\.)*)",\s*$', re.M)


class PublicationContractError(ValueError):
    pass


def read_repo_text(path: str) -> str:
    return (ROOT / path).read_text()


def _require_nonempty_sequence(claims: dict[str, Any], key: str) -> list[str]:
    values = claims.get(key, [])
    if not isinstance(values, list) or not values:
        raise PublicationContractError(f"public_claims.json must list {key}")
    if not all(isinstance(value, str) and value for value in values):
        raise PublicationContractError(f"public_claims.json {key} values must be non-empty strings")
    return values


def _require_nonempty_string(claims: dict[str, Any], key: str) -> str:
    value = claims.get(key, "")
    if not isinstance(value, str) or not value:
        raise PublicationContractError(f"public_claims.json must set {key}")
    return value


@dataclass(frozen=True)
class PublicationContract:
    claims: dict[str, Any]

    def __post_init__(self) -> None:
        if not isinstance(self.claims, dict):
            raise PublicationContractError("public_claims.json must contain a JSON object")

    @classmethod
    def from_json_text(cls, text: str) -> "PublicationContract":
        try:
            return cls(json.loads(text))
        except json.JSONDecodeError as exc:
            raise PublicationContractError(f"public_claims.json is invalid JSON: {exc}") from exc

    @classmethod
    def load(cls) -> "PublicationContract":
        try:
            return cls.from_json_text(CLAIMS_PATH.read_text())
        except FileNotFoundError as exc:
            raise PublicationContractError("missing public_claims.json") from exc

    @property
    def required_links(self) -> list[str]:
        return _require_nonempty_sequence(self.claims, "required_links")

    @property
    def required_project_slugs(self) -> list[str]:
        return _require_nonempty_sequence(self.claims, "required_project_slugs")

    @property
    def update_marker(self) -> str:
        return _require_nonempty_string(self.claims, "update_marker")

    @property
    def profile(self) -> dict[str, str]:
        value = self.claims.get("profile", {})
        if not isinstance(value, dict):
            raise PublicationContractError("public_claims.json profile must be an object")
        missing = [key for key in ("email", "handle") if not isinstance(value.get(key), str) or not value[key]]
        if missing:
            raise PublicationContractError(f"public_claims.json profile is missing: {', '.join(missing)}")
        return value

    @property
    def public_source_text(self) -> str:
        return "\n".join(read_repo_text(path) for path in PUBLIC_SOURCE_PATHS)

    @property
    def compiled_public_markers(self) -> list[str]:
        profile = self.profile
        handle = profile["handle"]
        return [
            self.update_marker,
            profile["email"],
            f"https://github.com/{handle}",
            f"https://linkedin.com/in/{handle}",
        ]

    def missing_required_public_links(self) -> list[str]:
        source_text = self.public_source_text
        return [value for value in self.required_links if value not in source_text]

    def missing_compiled_public_markers(self, compiled_text: str) -> list[str]:
        return [marker for marker in self.compiled_public_markers if marker not in compiled_text]

    def claim_rows(self) -> list[dict[str, Any]]:
        rows = self.claims.get("claims")
        if not isinstance(rows, list) or not rows:
            raise PublicationContractError("public_claims.json must list claims")
        return rows

    def validate_claim_ledger(self) -> None:
        rows = self.claim_rows()
        limitations = self.claims.get("limitations")
        if not isinstance(limitations, list) or not any(
            isinstance(item, str)
            and "inventory.json" in item
            and INVENTORY_SHA256 in item
            and "dispositions were applied" in item.lower()
            for item in limitations
        ):
            raise PublicationContractError(
                "public_claims.json limitations must cite inventory.json sha256 and that dispositions were applied"
            )

        rendered = self.public_source_text
        if "inventory.json was absent" in rendered:
            raise PublicationContractError("rendered page still says inventory.json was absent")
        seen: set[str] = set()
        for index, row in enumerate(rows):
            if not isinstance(row, dict):
                raise PublicationContractError(f"public_claims.json claims[{index}] must be an object")
            text = row.get("text")
            status = row.get("status")
            evidence = row.get("evidence")
            kind = row.get("class")
            if not isinstance(text, str) or not text.strip():
                raise PublicationContractError(f"public_claims.json claims[{index}] needs claim text")
            if text in seen:
                raise PublicationContractError(f"public_claims.json repeats claim text: {text}")
            seen.add(text)
            if status not in LEDGER_STATUSES:
                raise PublicationContractError(f"public_claims.json claim has an unknown status: {text}")
            if kind not in LEDGER_CLASSES:
                raise PublicationContractError(f"public_claims.json claim has an unknown class: {text}")
            if not isinstance(evidence, str) or not evidence.strip():
                raise PublicationContractError(f"public_claims.json claim needs an evidence pointer: {text}")
            if status in {"evidenced", "historical"}:
                if evidence == "no public evidence" or "https://" not in evidence or not _COMMIT_RE.search(evidence):
                    raise PublicationContractError(
                        f"public claim is missing a public URL and commit: {text}"
                    )
                if text not in rendered:
                    raise PublicationContractError(f"shown claim text is missing from public sources: {text}")
            else:
                if evidence != "no public evidence":
                    raise PublicationContractError(
                        f"unverified or withheld claim must say no public evidence: {text}"
                    )
                if text in rendered:
                    raise PublicationContractError(f"withheld claim is still rendered: {text}")

        shown = case_study_sentences(read_repo_text("data.jsx"))
        published = {row["text"] for row in rows if row["status"] in {"evidenced", "historical"}}
        missing = sorted(shown - published)
        if missing:
            raise PublicationContractError(
                "case-study sentence has no ledger row: " + missing[0]
            )
        extra = sorted(published - shown)
        if extra:
            raise PublicationContractError(
                "ledger row is not a shown case-study sentence: " + extra[0]
            )


def case_study_sentences(data: str) -> set[str]:
    found = set()
    for key in ("kicker", "problem", "works"):
        found.update(re.findall(rf'{key}: "((?:[^"\\]|\\.)*)"', data))
    found.update(_CASE_STUDY_LINE_RE.findall(data))
    return found


def rendered_publication_text() -> str:
    parts = []
    for path in RENDERED_SOURCE_PATHS:
        file_path = ROOT / path
        if not file_path.exists():
            raise PublicationContractError(f"missing rendered publication source: {path}")
        parts.append(file_path.read_text())
    return "\n".join(parts)


def find_forbidden_publication_snippets(text: str) -> list[str]:
    return [snippet for snippet in FORBIDDEN_PUBLICATION_SNIPPETS if snippet in text]
