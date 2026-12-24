#!/usr/bin/env python3
"""Merge a new scoring run into an existing market plan without overwriting it.

The existing clusters encode which ground the published posts already hold, and
content-ops/published.json is mapped against them by primary keyword. Replacing
a plan would silently unmap all of it, so new clusters are appended with fresh
ids and everything already in the file is left exactly as it was.

Adds to each new cluster the fields the editorial engine reads:
expertise_link, and local_specifics carrying the theme's "what the ranking
pages miss" note so a brief arrives with material rather than a keyword.

Usage:
  python3 merge_into_plan.py --plan seo/us/keyword-plan.json \
      --scored seo/us/work/scored.json --themes seo/us/corpus/themes.json \
      --profile seo/us/corpus/profile.json --prefix us-c --pass-name "..." \
      --titles seo/us/corpus/titles.json
"""
import argparse
import datetime
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, "content-ops", "scripts"))
from refill_queue import expertise_for  # noqa: E402  same mapping the engine uses


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--plan", required=True)
    ap.add_argument("--scored", required=True)
    ap.add_argument("--themes", required=True)
    ap.add_argument("--profile", required=True)
    ap.add_argument("--prefix", required=True)
    ap.add_argument("--pass-name", required=True)
    ap.add_argument("--titles")
    ap.add_argument("--parked")
    a = ap.parse_args()

    plan = json.load(open(a.plan, encoding="utf-8"))
    scored = json.load(open(a.scored, encoding="utf-8"))
    term_theme = json.load(open(a.themes, encoding="utf-8"))["term_theme"]
    profile = json.load(open(a.profile, encoding="utf-8"))
    titles = json.load(open(a.titles, encoding="utf-8")) if a.titles else {}
    new_parked = json.load(open(a.parked, encoding="utf-8")) if a.parked else []

    existing = plan.get("clusters", [])
    taken = {c.get("primary_keyword", "").lower() for c in existing}
    for c in existing:
        for k in c.get("keywords", []):
            taken.add((k["term"] if isinstance(k, dict) else k).lower())

    start = 0
    for c in existing:
        try:
            start = max(start, int(str(c["id"]).rsplit("-", 1)[-1]))
        except (ValueError, KeyError):
            pass

    added, skipped = [], []
    n = start
    for c in scored["clusters"]:
        if c["primary_keyword"].lower() in taken:
            skipped.append(c["primary_keyword"])
            continue
        theme = term_theme.get(c["primary_keyword"])
        if theme is None:
            votes = {}
            for k in c["keywords"]:
                t = term_theme.get(k["term"])
                if t:
                    votes[t] = votes.get(t, 0) + 1
            theme = max(votes, key=votes.get) if votes else None
        spec = profile["themes"].get(theme, {})
        n += 1
        c = dict(c)
        c["id"] = f"{a.prefix}-{n:03d}"
        c["theme"] = theme
        c["research_pass"] = a.pass_name
        c["expertise_link"] = expertise_for(c["primary_keyword"])
        if spec.get("serp_gap"):
            c["local_specifics"] = spec["serp_gap"]
        if titles.get(c["primary_keyword"]):
            c["suggested_title"] = titles[c["primary_keyword"]]
        added.append(c)

    plan["clusters"] = existing + added
    plan["parked"] = plan.get("parked", []) + new_parked
    rm = plan.setdefault("research_meta", {})
    passes = rm.setdefault("research_passes", [])
    passes.append({
        "name": a.pass_name,
        "date": datetime.date.today().isoformat(),
        "clusters_added": len(added),
        "keywords_added": sum(len(c["keywords"]) for c in added),
        "serp_checks": len([k for k in json.load(
            open(os.path.join(os.path.dirname(a.scored), "serp.json"),
                 encoding="utf-8")) if not k.startswith("_")]),
    })
    rm["clusters_out"] = len(plan["clusters"])
    plan["generated_at"] = datetime.date.today().isoformat()

    json.dump(plan, open(a.plan, "w", encoding="utf-8"), indent=2)
    print(f"{len(added)} clusters appended to {a.plan} "
          f"({len(existing)} kept, now {len(plan['clusters'])})")
    if skipped:
        print(f"  {len(skipped)} skipped as already in the plan: "
              + ", ".join(skipped[:6]))
    bands = {}
    for c in added:
        bands[c["band"]] = bands.get(c["band"], 0) + 1
    print("  new clusters by band: "
          + ", ".join(f"{k} {v}" for k, v in sorted(bands.items())))


if __name__ == "__main__":
    main()
